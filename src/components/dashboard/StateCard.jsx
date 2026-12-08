const colorVariants = {
    indigo: "bg-indigo-50 text-indigo-600",
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
};


const StatCard = ({title, value, icon: Icon, color = "indigo"}) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-3">

                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colorVariants[color]}`}>
                    <Icon size={20} />
                </div>
            </div>

            <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {Number(value ?? 0).toLocaleString()}
            </h3>
        </div>
    )
}

export default StatCard;