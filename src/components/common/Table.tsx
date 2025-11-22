// src/components/common/Table.tsx
import type { TableColumn } from '../../types'

interface TableProps<T> {
    columns: TableColumn<T>[]
    data: T[]
    keyField?: keyof T
    onRowClick?: (record: T) => void
    loading?: boolean
    emptyText?: string
    zebra?: boolean
    compact?: boolean
}

export const Table = <T extends Record<string, never>>({
                                                         columns,
                                                         data,
                                                         keyField = 'id' as keyof T,
                                                         onRowClick,
                                                         loading = false,
                                                         emptyText = '無資料',
                                                         zebra = true,
                                                         compact = false,
                                                     }: TableProps<T>) => {
    const zebraClass = zebra ? 'table-zebra' : ''
    const compactClass = compact ? 'table-compact' : ''
    const hoverClass = onRowClick ? 'hover' : ''

    if (loading) {
        return (
            <div className="flex justify-center py-8">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        )
    }

    if (data.length === 0) {
        return (
            <div className="text-center py-8 text-base-content/60">{emptyText}</div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className={`table w-full ${zebraClass} ${compactClass} ${hoverClass}`}>
                <thead>
                <tr>
                    {columns.map((column, index) => (
                        <th
                            key={index}
                            style={{ width: column.width }}
                            className={column.align ? `text-${column.align}` : ''}
                        >
                            {column.label}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {data.map((record) => (
                    <tr
                        key={String(record[keyField])}
                        onClick={() => onRowClick?.(record)}
                        className={onRowClick ? 'cursor-pointer' : ''}
                    >
                        {columns.map((column, index) => {
                            const value = record[column.key]
                            return (
                                <td
                                    key={index}
                                    className={column.align ? `text-${column.align}` : ''}
                                >
                                    {column.render ? column.render(value, record) : value}
                                </td>
                            )
                        })}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}
