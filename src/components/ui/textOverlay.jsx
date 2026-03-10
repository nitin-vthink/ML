const TextOverlay = ({ content, position }) => {
    return (
        <div className={position === 'top-left' ? `absolute top-[-40px] left-[-20px] z-0 pointer-events-none select-none` : `absolute bottom-[-60px] right-[-20px] z-0 pointer-events-none select-none`}>
            <h1
                className={position === 'top-left' ? `text-[180px] leading-none tracking-tighter opacity-[0.06] uppercase` : `text-[200px] leading-none tracking-tighter opacity-[0.06] uppercase`}
                style={{ fontFamily: 'Archivo Black, sans-serif' }}
            >
                {content}
            </h1>
        </div>
    )
}

export default TextOverlay