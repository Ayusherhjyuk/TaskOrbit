export default function SummaryCards({ total, upcoming, completed }: { total: number; upcoming: number; completed: number }) {
    const cards = [
      { label: "All Todos", value: total },
      { label: "Upcoming", value: upcoming },
      { label: "Completed", value: completed },
    ];
  
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl shadow-sm p-4 text-center">
            <h3 className="text-gray-700 font-medium">{card.label}</h3>
            <p className="text-2xl font-semibold mt-1">{card.value}</p>
          </div>
        ))}
      </div>
    );
  }
  