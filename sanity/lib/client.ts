import { createClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId, readToken } from "../env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: !readToken,
      token: readToken,
    })
  : null;
