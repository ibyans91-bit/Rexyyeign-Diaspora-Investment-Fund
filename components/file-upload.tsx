"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { ImageIcon, Video, X } from "@/components/icons"
import { supabaseBrowser } from "@/lib/supabase/client"
import { useAuth } from "@/lib/auth-context"

interface FileUploadProps {
  onFilesChange: (files: { images: string[]; videos: string[] }) => void
  maxImages?: number
  maxVideos?: number
}

export function FileUpload({ onFilesChange, maxImages = 10, maxVideos = 3 }: FileUploadProps) {
  const [images, setImages] = useState<string[]>([])
  const [videos, setVideos] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const { user } = useAuth()

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || !user) return

    setUploading(true)
    const newImages = [...images]

    for (let i = 0; i < files.length && newImages.length < maxImages; i++) {
      const file = files[i]
      if (!file) continue
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}/${Date.now()}-${Math.random()}.${fileExt}`
      const filePath = `listing_images/${fileName}`

      const { data, error } = await supabaseBrowser.storage
        .from('media')
        .upload(filePath, file)

      if (error) {
        console.error('Error uploading image:', error)
        continue
      }

      const { data: { publicUrl } } = supabaseBrowser.storage
        .from('media')
        .getPublicUrl(filePath)

      newImages.push(publicUrl)
    }

    setImages(newImages)
    onFilesChange({ images: newImages, videos })
    setUploading(false)
  }

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || !user) return

    setUploading(true)
    const newVideos = [...videos]

    for (let i = 0; i < files.length && newVideos.length < maxVideos; i++) {
      const file = files[i]
      if (!file) continue
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}/${Date.now()}-${Math.random()}.${fileExt}`
      const filePath = `listing_videos/${fileName}`

      const { data, error } = await supabaseBrowser.storage
        .from('media')
        .upload(filePath, file)

      if (error) {
        console.error('Error uploading video:', error)
        continue
      }

      const { data: { publicUrl } } = supabaseBrowser.storage
        .from('media')
        .getPublicUrl(filePath)

      newVideos.push(publicUrl)
    }

    setVideos(newVideos)
    onFilesChange({ images, videos: newVideos })
    setUploading(false)
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    setImages(newImages)
    onFilesChange({ images: newImages, videos })
  }

  const removeVideo = (index: number) => {
    const newVideos = videos.filter((_, i) => i !== index)
    setVideos(newVideos)
    onFilesChange({ images, videos: newVideos })
  }

  return (
    <div className="space-y-4">
      {/* Image Upload */}
      <div className="space-y-2">
        <Label>
          Photos ({images.length}/{maxImages})
        </Label>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={images.length >= maxImages || uploading}
            onClick={() => document.getElementById("image-upload")?.click()}
          >
            <ImageIcon className="h-4 w-4 mr-2" />
            {uploading ? "Uploading..." : "Add Photos"}
          </Button>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageUpload}
          />
          <p className="text-xs text-muted-foreground">JPG, PNG up to 5MB each</p>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-4 gap-2 mt-2">
            {images.map((img, index) => (
              <div key={index} className="relative group">
                <img
                  src={img || "/placeholder.svg"}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video Upload */}
      <div className="space-y-2">
        <Label>
          Videos ({videos.length}/{maxVideos})
        </Label>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={videos.length >= maxVideos || uploading}
            onClick={() => document.getElementById("video-upload")?.click()}
          >
            <Video className="h-4 w-4 mr-2" />
            {uploading ? "Uploading..." : "Add Videos"}
          </Button>
          <input id="video-upload" type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
          <p className="text-xs text-muted-foreground">MP4, MOV up to 50MB each</p>
        </div>

        {videos.length > 0 && (
          <div className="space-y-2">
            {videos.map((video, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Video {index + 1}</span>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={() => removeVideo(index)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">Files uploaded to Supabase Storage</p>
    </div>
  )
}
