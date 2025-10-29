"use client"

import { useState } from "react"
import { Plus, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CustomViewsBottomSheet } from "@/components/custom-views-bottom-sheet"

export function CustomViewsContainer() {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false)

  return (
    <>
      <div className="px-4 lg:px-6">
        <Card 
          className="border-dashed border-2 border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer bg-muted/5"
          onClick={() => setIsBottomSheetOpen(true)}
        >
          <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
            <div className="rounded-full bg-primary/10 p-4 mb-4">
              <Plus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Create your own views</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Plot your own charts and generate insights using GameRamp intelligence
            </p>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={(e) => {
                e.stopPropagation()
                setIsBottomSheetOpen(true)
              }}
            >
              <MessageSquare className="h-4 w-4" />
              Start Conversation
            </Button>
          </CardContent>
        </Card>
      </div>

      <CustomViewsBottomSheet 
        isOpen={isBottomSheetOpen} 
        onClose={() => setIsBottomSheetOpen(false)} 
      />
    </>
  )
}
