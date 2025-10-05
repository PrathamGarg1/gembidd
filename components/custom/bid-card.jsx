"use client"
import { motion } from "framer-motion"
import { Calendar, Building, Package, DollarSign, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatDate, getStatusColor, getStatusText } from "@/lib/utils"
import Link from "next/link"


export const BidCard = ({ bid, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-l-4 border-l-blue-500">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
              {bid.category}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={bid.is_high_value ? "destructive" : "secondary"}>
                {bid.is_high_value ? "High Value" : "Regular"}
              </Badge>
              <Badge className={getStatusColor(bid.bid_status)}>
                {getStatusText(bid.bid_status)}
              </Badge>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">
            {bid.bid_number}
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-blue-500" />
              <div>
                <p className="font-medium">{bid.ministry}</p>
                <p className="text-gray-600 dark:text-gray-400">{bid.department}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-green-500" />
              <div>
                <p className="font-medium">Quantity</p>
                <p className="text-gray-600 dark:text-gray-400">{bid.quantity.toLocaleString()} units</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              <div>
                <p className="font-medium">Start Date</p>
                <p className="text-gray-600 dark:text-gray-400">{formatDate(bid.start_date)}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-red-500" />
              <div>
                <p className="font-medium">End Date</p>
                <p className="text-gray-600 dark:text-gray-400">{formatDate(bid.end_date)}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium">Match Score: {(bid.score * 100).toFixed(1)}%</span>
            </div>


             <Link
                href={`https://bidplus.gem.gov.in/showbidDocument/${bid.bid_id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                  <Button variant="outline" size="sm" className="group-hover:bg-blue-50 dark:group-hover:bg-blue-950">
                    View Details
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
              </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
