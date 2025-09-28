import { z } from "zod";

export const TypeIDSchema = z.object({
    data: z.object({
        id: z.string()
    })
})

//? Schema Validado de la API ======================================================================================================

export const AnalysisResultSchema = z.object({ //? Correcto
    method: z.string(),
    engine_name: z.string(),
    category: z.string(),
    result: z.string()
})
export const DescriptionSchema = z.object({

})

export const TypeReportsSchema = z.object({
    data: z.object({
        attributes: z.object({
            first_submission_date: z.number(), //? Correcto
            last_submission_date: z.number(), //? Correcto
            url: z.string(), //? Correcto
            times_submitted: z.number(),
            html_meta: z.optional(z.object({
                // title: z.string().nullable(),
                description: z.optional(z.array(z.string())),  //? Parece que se manjea con un array
                "og:image": z.optional(z.array(z.string())),
            })),
            last_analysis_results: z.record(AnalysisResultSchema), //? Correcto
            last_analysis_stats: z.object({
                malicious: z.number(),
                suspicious: z.number(),
                undetected: z.number(),
                harmless: z.number(),
                timeout: z.number()
            }),
            last_http_response_headers: z.object({
                Date: z.optional(z.string()),
                date: z.optional(z.string()),
            }),
            last_modification_date: z.number(), //? Correcto
            categories: z.object({
                BitDefender: z.optional(z.string()),
                Xcitium: z.optional(z.string()),
                DrWeb: z.optional(z.string()),
                Sophos: z.optional(z.string()),
                Forcepoint: z.optional(z.string()),
                Webroot: z.optional(z.string()),
            }),
        })
    })
})


/* 

            
            
            reputation: z.number()
 */