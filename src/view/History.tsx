import { changeUTC } from "../services/URLService"
import { useAppStore } from "../store/useAppStore"
export default function History() {

  const history = useAppStore((state) => state.history)
  const deleteResult = useAppStore((state) => state.deleteResult)

  return (
    <>
      {history.length > 0 ?
        (<div className="my-28 m-auto w-11/12">
          <h1 className="font-bold text-2xl text-center mb-16">Historial de Analisis</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((result) =>
            (<div key={result.data.attributes.times_submitted} className="w-full h-full p-5 border-2 border-zinc-500 rounded-xl">
              <div className="flex justify-between flex-col items-center h-full">
                <div>
                  <p> <strong>Web Analizada : </strong>{result.data.attributes.url}</p>
                  <strong>Estadisticas del Analisis :</strong>

                  <li>{result.data.attributes.last_analysis_stats.harmless == 0 ? 'Ningun proveedor de seguridad encontro el enlace inofensivo' : `${result.data.attributes.last_analysis_stats.harmless} Proveedores de seguridad encontraron el enlace inofensivo`}</li>
                  <li className={result.data.attributes.last_analysis_stats.malicious ? 'text-red-600 font-bold' : ''}>{result.data.attributes.last_analysis_stats.malicious == 0 ? 'Ningun proveedor de seguridad encontro el enlace malicioso' : `${result.data.attributes.last_analysis_stats.malicious} Proveedores de seguridad encontraron el enlace malicioso (Por medidas de seguridad no se recomienda ingresar a este enlace)`}</li>
                  <li className={result.data.attributes.last_analysis_stats.suspicious ? 'text-orange-600 font-bold' : ''}>{result.data.attributes.last_analysis_stats.suspicious == 0 ? 'Ningun proveedor de seguridad encontro el enlace sospechoso' : `${result.data.attributes.last_analysis_stats.suspicious} Proveedores de seguridad encontraron el enlace sospechoso`}</li>
                  <li>{result.data.attributes.last_analysis_stats.undetected == 0 ? 'Ningun proveedor de seguridad encontro el enlace indetectable' : `${result.data.attributes.last_analysis_stats.undetected} Proveedores de seguridad encontraron el enlace indetectable`}</li>

                  <p><strong>Ultimo Analisis : </strong>{changeUTC(result.data.attributes.last_submission_date)}</p>
                  <p><strong>Descripción : </strong>{result.data.attributes.html_meta?.description || 'No se encontro descripcion para esta web'}</p>
                  <p className="capitalize"><strong>Categoria : </strong>{result.data.attributes.categories.BitDefender || result.data.attributes.categories.Sophos || result.data.attributes.categories.Xcitium || result.data.attributes.categories.DrWeb || result.data.attributes.categories.Forcepoint || result.data.attributes.categories.DrWeb}</p>
                </div>
                <div className="mt-4">
                  <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded" onClick={() => deleteResult(result.data.attributes.times_submitted)}>Eliminar del Historial</button>
                </div>
              </div>
            </div >
            ))
            }
          </div>
        </div>)
        :
        (<div className="m-auto w-11/12 mt-28">
          <h1 className="font-bold text-2xl text-center">Aún no tienes ningun analisis en el historial</h1>
          <p className="text-center py-8">Puedes realizar uno en la seccion de busqueda.</p>
        </div>)}
    </>
  )
}


