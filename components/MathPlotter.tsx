import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label
} from 'recharts';

interface MathPlotterProps {
  formula: (x: number) => number | null;
  domain?: [number, number]; // [min, max]
  range?: [number, number];
  title?: string;
  showGrid?: boolean;
  referenceFormula?: (x: number) => number; // Optional reference line like y=x
  referenceColor?: string;
  lineColor?: string;
}

const MathPlotter: React.FC<MathPlotterProps> = ({
  formula,
  domain = [-10, 10],
  range = [-10, 10],
  title,
  showGrid = true,
  referenceFormula,
  referenceColor = "#94a3b8",
  lineColor = "#8b5cf6"
}) => {
  
  const data = useMemo(() => {
    const points = [];
    // Generate enough points for smoothness
    const step = 0.5;
    for (let x = domain[0]; x <= domain[1]; x += step) {
      // Float correction
      const safeX = Math.round(x * 10) / 10;
      const y = formula(safeX);
      const refY = referenceFormula ? referenceFormula(safeX) : null;
      
      points.push({
        x: safeX,
        y: y,
        refY: refY
      });
    }
    return points;
  }, [formula, domain, referenceFormula]);

  return (
    <div className="w-full h-[350px] bg-slate-800 rounded-xl p-4 shadow-lg border border-slate-700">
      {title && <h3 className="text-center text-slate-300 mb-2 font-medium">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#334155" />}
          
          {/* Axis Definitions */}
          <XAxis 
            dataKey="x" 
            type="number" 
            domain={domain} 
            allowDataOverflow={true}
            stroke="#94a3b8"
            tickFormatter={(val) => val === 0 ? '' : val}
          />
          <YAxis 
            type="number" 
            domain={range} 
            allowDataOverflow={true}
            stroke="#94a3b8"
          />
          
          {/* Origin Lines */}
          <ReferenceLine y={0} stroke="#e2e8f0" strokeWidth={2} />
          <ReferenceLine x={0} stroke="#e2e8f0" strokeWidth={2} />

          {/* Reference Line (Optional) */}
          {referenceFormula && (
            <Line
              type="monotone"
              dataKey="refY"
              stroke={referenceColor}
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              isAnimationActive={false}
            />
          )}

          {/* Main Function Line */}
          <Line
            type="monotone"
            dataKey="y"
            stroke={lineColor}
            strokeWidth={3}
            dot={false}
            isAnimationActive={false}
          />
          
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
            formatter={(value: number) => value !== null ? value.toFixed(2) : 'Tanımsız'}
            labelFormatter={(label) => `x: ${label}`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MathPlotter;
