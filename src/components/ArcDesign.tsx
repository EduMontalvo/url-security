import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge'

type ArcDesignProps = {
  value:number,
  /* name:string */
}
export default function ArcDesign({value}:ArcDesignProps) {
  // Settings para el componente Gauge
  const settings = {
    width: 180,
    height: 180,
    value // Usamos el valor de undetected
  };

  return (
    <div className='my-8 '>
      <Gauge
        {...settings}
        cornerRadius="50%"
        innerRadius="92%"  // Ajustamos el innerRadius para adelgazar el arco
        outerRadius="100%" // Mantener el outerRadius a 100%
        sx={{
          '& .MuiGauge-arc': {
            transition: 'transform 0.5s ease-out',
          },
          [`& .${gaugeClasses.valueText}`]: {
            fontSize: 50,
            fontFamily: 'sans-serif',
            fontWeight: 'normal',
            transition: 'none',
          },
          [`& .${gaugeClasses.valueArc}`]: {
            fill: '#ef4444',
          },
          [`& .${gaugeClasses.referenceArc}`]: {
            fill: '#3F3F46',
          },
        }}
      />
    </div>
  );
}
