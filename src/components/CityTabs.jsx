import React from 'react'

export default function CityTabs({ cities, selected, onSelect }) {
  return (
    <div className="flex gap-3">
      {cities.map((c) => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className={`px-4 py-2 rounded-lg ${
            selected === c ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-blue-600'
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}
