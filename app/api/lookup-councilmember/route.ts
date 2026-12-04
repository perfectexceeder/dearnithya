export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const address = String(body?.address || "").trim();

    if (!address) {
      return Response.json({ error: "Address is required." }, { status: 400 });
    }

    const candidates = await geocodeAddressCandidates(address);

    if (!candidates.length) {
      return Response.json({ error: "Address not found." }, { status: 404 });
    }

    for (const candidate of candidates) {
      const district = await lookupCouncilDistrict(candidate.lon, candidate.lat);
      if (district) {
        return Response.json({
          district,
          matchedAddress: candidate.label,
        });
      }
    }

    return Response.json(
      {
        error: `No City Council district match found. Best matched address: ${candidates[0].label}`,
      },
      { status: 404 }
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Lookup failed." },
      { status: 500 }
    );
  }
}

type Candidate = {
  lat: number;
  lon: number;
  label: string;
  score: number;
};

async function geocodeAddressCandidates(address: string): Promise<Candidate[]> {
  const cityUrl = new URL(
    "https://maps.lacity.org/lahub/rest/services/centerlineLocator/GeocodeServer/findAddressCandidates"
  );
  cityUrl.search = new URLSearchParams({
    f: "json",
    SingleLine: address,
    City: "Los Angeles",
    outSR: "4326",
    maxLocations: "10",
    outFields: "*",
    MatchOutOfRange: "false",
  }).toString();

  const cityResponse = await fetch(cityUrl.toString(), {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (cityResponse.ok) {
    const cityData = await cityResponse.json();
    const cityCandidates = normalizeCandidates(cityData?.candidates);

    if (cityCandidates.length) {
      return cityCandidates;
    }
  }

  const countyUrl = new URL(
    "https://geocode.gis.lacounty.gov/geocode/rest/services/CAMS_Locator/GeocodeServer/findAddressCandidates"
  );
  countyUrl.search = new URLSearchParams({
    f: "json",
    SingleLine: `${address}, Los Angeles, CA`,
    outSR: "4326",
    maxLocations: "10",
    outFields: "*",
  }).toString();

  const countyResponse = await fetch(countyUrl.toString(), {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!countyResponse.ok) {
    throw new Error("Address lookup is unavailable right now.");
  }

  const countyData = await countyResponse.json();
  return normalizeCandidates(countyData?.candidates);
}

function normalizeCandidates(rawCandidates: any): Candidate[] {
  if (!Array.isArray(rawCandidates)) return [];

  return rawCandidates
    .filter(
      (item) =>
        item?.location &&
        Number.isFinite(Number(item.location.x)) &&
        Number.isFinite(Number(item.location.y))
    )
    .map((item) => ({
      lat: Number(item.location.y),
      lon: Number(item.location.x),
      label: String(item.address || "").trim(),
      score: Number(item.score || 0),
    }))
    .sort((a, b) => b.score - a.score);
}

async function lookupCouncilDistrict(lon: number, lat: number): Promise<string | null> {
  const url = new URL(
    "https://public.gis.lacounty.gov/public/rest/services/LACounty_Dynamic/Political_Boundaries/MapServer/33/query"
  );

  url.search = new URLSearchParams({
    f: "json",
    geometry: `${lon},${lat}`,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    returnGeometry: "false",
    outFields: "DISTRICT,MEMBER",
  }).toString();

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("District lookup is unavailable right now.");
  }

  const data = await response.json();
  const feature = Array.isArray(data?.features) ? data.features[0] : null;

  if (!feature) return null;

  const rawDistrict =
    feature.attributes?.DISTRICT ??
    feature.attributes?.district ??
    feature.attributes?.MEMBER ??
    "";

  const match = String(rawDistrict).match(/\d+/);

  return match ? match[0] : null;
}
