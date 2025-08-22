// Partner logos placeholder data
const partners = [
  { name: "Company 1", width: 233, height: 66 },
  { name: "Company 2", width: 222, height: 74 },
  { name: "Company 3", width: 180, height: 89 },
  { name: "Company 4", width: 251, height: 54 },
  { name: "Company 5", width: 247, height: 66 },
  { name: "Company 6", width: 143, height: 114 }
];

export default function Partners() {
  return (
    <section className="py-20 mt-16">
      {/* Section Header */}
      <div className="mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-8">[ partners ]</p>
        <h2 className="font-sora text-[60px] leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1700px]">
          Our trusted collaborators in progress and success
        </h2>
      </div>

      {/* Partner Logos */}
      <div className="flex items-center justify-between opacity-50 max-w-[1843px]">
        {partners.map((partner, index) => (
          <div 
            key={index}
            className="flex items-center justify-center bg-gray-200 rounded-lg"
            style={{ 
              width: `${partner.width}px`, 
              height: `${partner.height}px` 
            }}
          >
            <span className="text-gray-500 font-medium text-sm">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
