import React from 'react'
import { useToolState } from '../store';
import "../styles/toolbar.scss";

const SettingBar = () => {
  const setLineWidth = useToolState((state) => state.setLineWidth);
  const setStrokeColor = useToolState((state) => state.setStrokeColor);
  return (
    <div className="setting-bar">
      <label htmlFor="line-width">Толшина линии</label>
      <input 
        onChange={(e) => setLineWidth(Number(e.target.value))}
        style={{ margin: '0 10px' }} 
        id="line-width" 
        type="number" 
        defaultValue={1} 
        min={1} 
        max={50} 
      />
      <label htmlFor="stroke-color">Цвет обводки</label>
      <input 
        onChange={(e) => setStrokeColor(e.target.value)}
        style={{ margin: '0 10px' }} 
        id="stroke-color" 
        type="color" 
        defaultValue="#000000" 
      />
    </div>
  )
}

export default SettingBar