import { useMemo } from "react"
import { useAppStore } from "../store/useAppStore"
import { BarsOutlined, BarChartOutlined, CodeSandboxOutlined } from '@ant-design/icons'
import ArcDesign from "../components/ArcDesign"
import { changeUTC } from "../services/URLService"
import CustomizedSnackbars from "../components/CustomizedSnackbars"
import { Fade, Zoom } from "react-awesome-reveal"


export default function IndexPage() {

  const dataID = useAppStore((state) => state.dataID)
  const resultsDataFetch = useAppStore((state) => state.resultsDataFetch)
  const setFavorite = useAppStore((state) => state.setFavorite)
  const success = useAppStore((state) => state.success)
  const error = useAppStore((state) => state.error)

  const existID = useMemo(() => dataID.data.id !== '', [dataID])

  const ValidarExist = () => {
    if (existID && resultsDataFetch?.data) {
      const resultsAnalyze = resultsDataFetch.data.attributes
      return resultsAnalyze
    }
  }

  const Validado = ValidarExist()

  let Image = Validado?.html_meta?.["og:image"]
  const ImageNotFound = 'https://www.svgrepo.com/show/366275/missing-image.svg'

  const handleCick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault()
    setFavorite(resultsDataFetch)
  }

  return (
    <>
      {<div>
        <CustomizedSnackbars Mensaje={success ? 'Se guardo en el Historial' : error ? 'Ya se encuentra en el Historial' : ''} open={success || error} changeIcon={success ? 'success' : error ? 'warning' : ''} />
        {Validado && (
          <>
            <div className="w-full md:w-11/12 m-auto mb-10 flex-wrap">
              <Zoom key={Validado.times_submitted}>
                <div className="flex flex-col md:flex-row md:justify-center align-items-center gap-4">
                  <div className="flex flex-col items-center">
                    <ArcDesign value={Validado.last_analysis_stats.harmless} /* name="Inofensivo" */ />
                    <h2 className="text-2xl font-bold text-center text-zinc-700">Inofencivo</h2>
                  </div>
                  <div className="flex flex-col items-center">
                    <ArcDesign value={Validado.last_analysis_stats.malicious} /* n|ame="Malicioso" */ />
                    <h2 className="text-2xl font-bold text-center text-zinc-700">Malicioso</h2>
                  </div>
                  <div className="flex flex-col items-center">
                    <ArcDesign value={Validado.last_analysis_stats.suspicious} /* name="Sospechoso" */ />
                    <h2 className="text-2xl font-bold text-center text-zinc-700">Sospechoso</h2>
                  </div>
                  <div className="flex flex-col items-center">
                    <ArcDesign value={Validado.last_analysis_stats.undetected} /* name="No Detectado" */ />
                    <h2 className="text-2xl font-bold text-center text-zinc-700">No Detectado</h2>
                  </div>
                </div>
              </Zoom>
            </div>
            <div className="grid grid-cols-1 mx-2 grid-rows-2 px-4 md:pr-0 py-8 border-zinc-700 rounded-xl border-2
            md:grid-cols-2 md:grid-rows-1 md:w-4/5 md:mx-auto md:gap-4 lg:gap-10">
              {/* <div className="grid md:grid-cols-2 mx-auto   m-auto  gap-8 md:gap-2"> */}
              <div className="flex flex-col justify-center align-items-center row-span-1">
                <h1 className="text-base text-center font-bold pb-4">Estadisticas del Analisis</h1>
                <p> <strong>Web Analizada : </strong>{Validado.url}</p>
                <p><strong>Primer Analisis : </strong>{changeUTC(Validado.first_submission_date)}</p>
                <p><strong>Ultimo Analisis : </strong>{changeUTC(Validado.last_submission_date)}</p>
                <p><strong>Descripción : </strong>{Validado.html_meta?.description || 'No se encontro descripcion para esta web'}</p>
                <p className="capitalize"><strong>Categoria : </strong>{Validado.categories.BitDefender || Validado.categories.Sophos || Validado.categories.Xcitium || Validado.categories.DrWeb || Validado.categories.Forcepoint || Validado.categories.DrWeb}</p>
                <p><strong>Número de veces que se ha comprobado : </strong>{Validado.times_submitted}</p>
                <p><strong>Ultima Modificación : </strong>{changeUTC(Validado.last_modification_date)}</p>
              </div>
              <div className="flex justify-center md:items-center ">
                <img src={Image ? Image[0] : ImageNotFound } alt="Imagen no encontrada" className="w-4/5 md:w-5/6 m-auto rounded-xl" />
              </div>
              <div className="flex justify-center items-center md:col-span-2 md:h-1/3">
                <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded " onClick={handleCick}>Guardar estadisticas del Analisis</button>
              </div>
            </div>

          </>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10 m-auto w-4/5">
          {Validado && ((Object.entries(Validado.last_analysis_results).map(([name, result]) => (
            <Fade key={name}>
              <div key={name} className="bg-zinc-700 rounded-xl h-56 px-8 flex justify-center
            align-items-center flex-col">
                <h1 className="text-white text-3xl font-semibold mb-4">{result.engine_name}</h1>
                <p className="h-1 bg-white font-normal mb-4"></p>
                <div className="flex justify-between capitalize text-white text-lg">
                  <p className="font-normal"><BarsOutlined /> Categoria</p>
                  <p className="font-semibold">{result.category === 'harmless' ? 'Inofensivo' : 'No detectado'}</p>
                </div>
                <div className="flex justify-between capitalize text-white text-lg">
                  <p className="font-normal"><CodeSandboxOutlined /> Metodo de Analisis</p>
                  <p className="font-semibold">{result.method}</p>
                </div>
                <div className="flex justify-between capitalize text-lg">
                  <p className="text-white font-normal"><BarChartOutlined /> Resultado</p>
                  <p> <b className={result.result === 'clean' ? 'text-green-600 font-bold' : 'text-orange-300 font-bold'}>{result.result === 'clean' ? 'Limpio' : 'Sin Calificar'}</b></p>
                </div>
              </div>
            </Fade>
          ))))}
        </div>
      </div>}
    </>
  )
}