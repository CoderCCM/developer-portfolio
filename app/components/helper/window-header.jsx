const WindowHeader = ({windowTitle}) => {
    return (
        <div>
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-orange-600 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
        <div className="px-4 lg:px-8 py-5 relative">
        <div className="group flex flex-row items-center gap-2 w-fit">
            {/* Close */}
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#ff5f57] border border-[#e0443e] shadow-sm">
            <svg viewBox="0 0 12 12" className="h-3 w-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" stroke="#7a1b16" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            </div>

            {/* Minimize */}
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#febc2e] border border-[#dea123] shadow-sm">
            <svg viewBox="0 0 12 12" className="h-3 w-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <path d="M3 6h6" stroke="#885900" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            </div>

            {/* Maximize */}
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#28c840] border border-[#1dad32] shadow-sm">
            <svg viewBox="0 0 12 12" className="h-3 w-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <path d="M3 8V3h5L3 8ZM9 4V9H4L9 4Z" fill="#006500" />
            </svg>
            </div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pl-24 pr-4 lg:px-24">
        <p className="truncate text-orange-600 text-base lg:text-xl">
            {windowTitle}
        </p>
        </div>
        </div>
        </div>
    );
}

export default WindowHeader;