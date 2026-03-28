export default function ProductCard({ title = 'Product', price = '$0.00', image = '', description = '' }){
    return (
        <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="h-40 bg-gray-100 rounded mb-3 flex items-center justify-center overflow-hidden">
                {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt={title} className="object-contain h-full" />
                ) : (
                    <span className="text-gray-400">No image</span>
                )}
            </div>

            <h3 className="font-medium text-gray-900">{title}</h3>
            {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}

            <div className="mt-3 flex items-center justify-between">
                <span className="font-semibold text-blue-600">{price}</span>
                <button className="px-3 py-1 bg-blue-600 text-white rounded">Buy</button>
            </div>
        </div>
    );
}