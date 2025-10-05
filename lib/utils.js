import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date) {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function getStatusColor(status) {
  switch (status) {
    case 1:
      return "bg-green-100 text-green-800 border-green-200"
    case 0:
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function getStatusText(status) {
  switch (status) {
    case 1:
      return "Active"
    case 0:
      return "Pending"
    default:
      return "Inactive"
  }
}
