function WhatsAppButton() {
    const number = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')

    if (!number) return null

    const message = encodeURIComponent('Hello Cartify, I need help with an order.')

    return (
        <a
            href={`https://wa.me/${number}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Cartify on WhatsApp"
            className="fixed bottom-5 right-5 z-[200] w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center no-underline hover:scale-105 transition-transform"
        >
            <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current" aria-hidden="true">
                <path d="M16.04 3C8.88 3 3.08 8.78 3.08 15.92c0 2.28.6 4.5 1.74 6.45L3 29l6.78-1.78a13 13 0 0 0 6.26 1.6C23.2 28.82 29 23.04 29 15.9S23.2 3 16.04 3Zm7.64 18.37c-.33.93-1.93 1.77-2.66 1.88-.68.1-1.56.15-2.52-.16-.58-.18-1.32-.43-2.28-.84-4-1.73-6.6-5.76-6.8-6.03-.2-.26-1.62-2.16-1.62-4.12 0-1.96 1.03-2.92 1.39-3.32.36-.4.79-.5 1.05-.5h.76c.24.01.57-.09.89.68.33.79 1.12 2.75 1.22 2.95.1.2.17.43.03.69-.13.26-.2.43-.39.66-.2.23-.42.51-.6.68-.2.2-.4.41-.17.81.23.4 1.03 1.69 2.2 2.74 1.51 1.35 2.79 1.77 3.19 1.97.39.2.62.17.85-.1.23-.26 1-1.15 1.26-1.55.26-.39.53-.33.89-.2.36.13 2.29 1.08 2.68 1.28.39.2.65.29.75.46.1.16.1.95-.23 1.88Z" />
            </svg>
        </a>
    )
}

export default WhatsAppButton
