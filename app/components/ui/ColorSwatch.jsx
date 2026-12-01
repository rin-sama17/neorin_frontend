export default function ColorSwatch({ hex, name, selected, onClick, size = 28 }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={name}
      style={{ width: size, height: size }}
      className={`relative rounded-full border transition-transform hover:scale-110 ${
        selected ? 'ring-2 ring-primary ring-offset-2 border-transparent' : 'border-gray-200'
      }`}
    >
      <span className="absolute inset-0.5 rounded-full" style={{ backgroundColor: hex }} />
    </button>
  )
}
