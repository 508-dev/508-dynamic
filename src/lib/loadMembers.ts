interface MembersApiResponse {
  list?: unknown[];
}

interface LoadedMember {
  id: string;
  name: string;
  description?: string | null;
  skills: string[];
  type: string;
  publicPhotoId?: string;
  publicPhotoName?: string;
  publicDescription?: string | null;
  publicLink?: string;
  cWebsiteLink?: string[] | null;
  cLinkedIn?: string | null;
  cPublicJobTitle?: string;
}

interface LoadMembersResult {
  list: LoadedMember[];
  loaded: boolean;
}

const MEMBERS_FETCH_TIMEOUT_MS = 5000;
// EspoCRM returns at most 200 records per list request, so we page through.
const MEMBERS_PAGE_SIZE = 200;
const MEMBERS_MAX_PAGES = 10;

// CRM Contact types shown on the site. "Inactive Member", "Prospect" and
// "Candidate / Member" are left out.
const ACTIVE_MEMBER_TYPES: readonly string[] = ["Member"];

// Members with no public description and no description have nothing to show
// under their name, so they're left out.
function hasDescription(member: LoadedMember): boolean {
  return Boolean(
    member.publicDescription?.trim() || member.description?.trim(),
  );
}

// Only request the fields the site renders, not private CRM fields.
const MEMBER_FIELDS = [
  "id",
  "name",
  "description",
  "skills",
  "type",
  "publicPhotoId",
  "publicPhotoName",
  "publicDescription",
  "publicLink",
  "cWebsiteLink",
  "cLinkedIn",
  "cPublicJobTitle",
];

function buildMembersUrl(rootApi: string, offset: number): URL {
  const url = new URL("/api/v1/Contact", rootApi);
  url.searchParams.set("maxSize", String(MEMBERS_PAGE_SIZE));
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("select", MEMBER_FIELDS.join(","));
  url.searchParams.set("where[0][type]", "in");
  url.searchParams.set("where[0][attribute]", "type");
  for (const type of ACTIVE_MEMBER_TYPES) {
    url.searchParams.append("where[0][value][]", type);
  }
  return url;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getOptionalString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function getOptionalNullableString(value: unknown): string | null | undefined {
  return value === null || typeof value === "string" ? value : undefined;
}

function getStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function toLoadedMember(value: unknown): LoadedMember | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = getOptionalString(value.id);
  const name = getOptionalString(value.name);
  const type = getOptionalString(value.type);

  if (!id || !name || !type) {
    return null;
  }

  return {
    id,
    name,
    type,
    skills: getStringArray(value.skills),
    description: getOptionalNullableString(value.description),
    publicPhotoId: getOptionalString(value.publicPhotoId),
    publicPhotoName: getOptionalString(value.publicPhotoName),
    publicDescription: getOptionalNullableString(value.publicDescription),
    publicLink: getOptionalString(value.publicLink),
    cWebsiteLink: getStringArray(value.cWebsiteLink),
    cLinkedIn: getOptionalNullableString(value.cLinkedIn),
    cPublicJobTitle: getOptionalString(value.cPublicJobTitle),
  };
}

async function fetchMembersPage(
  rootApi: string,
  apiKey: string,
  offset: number,
): Promise<unknown[] | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    MEMBERS_FETCH_TIMEOUT_MS,
  );

  try {
    const response = await fetch(buildMembersUrl(rootApi, offset), {
      headers: {
        "X-api-key": apiKey,
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as MembersApiResponse;

    return Array.isArray(data.list) ? data.list : null;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function loadMembers(
  rootApi?: string,
  apiKey?: string,
): Promise<LoadMembersResult> {
  if (!rootApi || !apiKey) {
    return { list: [], loaded: false };
  }

  try {
    const items: unknown[] = [];

    for (let page = 0; page < MEMBERS_MAX_PAGES; page++) {
      const batch = await fetchMembersPage(rootApi, apiKey, items.length);

      if (batch === null) {
        return { list: [], loaded: false };
      }

      items.push(...batch);

      if (batch.length < MEMBERS_PAGE_SIZE) {
        break;
      }
    }

    // The CRM query already filters by type; the type check guards against it
    // being ignored.
    const list = items
      .map((item) => toLoadedMember(item))
      .filter(
        (item): item is LoadedMember =>
          item !== null &&
          ACTIVE_MEMBER_TYPES.includes(item.type) &&
          hasDescription(item),
      );

    return {
      list,
      loaded: items.length === 0 || list.length > 0,
    };
  } catch {
    return { list: [], loaded: false };
  }
}
