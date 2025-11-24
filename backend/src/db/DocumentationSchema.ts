import { z } from "zod";

export const DocumentationSchema = z.object({
  title: z.string(),
  number: z.string(),
  publishTime: z.string().transform((val) => new Date(val)),
  revisionTime: z.string().transform((val) => new Date(val)),
  revisionNo: z.string(),
  page: z.string(),
  description: z.string(),
  content: z.string(),
});
