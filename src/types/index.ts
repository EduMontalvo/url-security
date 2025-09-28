import { z } from "zod";
import {   TypeIDSchema, TypeReportsSchema } from "../schema/report-schema";

export type DataList = z.infer<typeof TypeIDSchema>
// export type ResultsData = z.infer<typeof TypeReportsSchema>
export type ResultsData = z.infer<typeof TypeReportsSchema>
