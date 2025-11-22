// src/components/common/Loading.tsx

interface LoadingProps {
    size?: 'xs' | 'sm' | 'md' | 'lg'
    text?: string
    fullScreen?: boolean
}

export const Loading = ({ size = 'md', text, fullScreen = false }: LoadingProps) => {
    const sizeClass = `loading-${size}`

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-base-300 bg-opacity-50 flex items-center justify-center z-50">
                <div className="text-center">
                    <span className={`loading loading-spinner ${sizeClass}`}></span>
                    {text && <p className="mt-4 text-base-content">{text}</p>}
                </div>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center py-8">
            <div className="text-center">
                <span className={`loading loading-spinner ${sizeClass}`}></span>
                {text && <p className="mt-2 text-sm text-base-content">{text}</p>}
            </div>
        </div>
    )
}
