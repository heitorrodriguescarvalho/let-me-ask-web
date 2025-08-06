import type { GetRoomsApiResponse } from '@/http/types/get-rooms-response'
import { useQuery } from '@tanstack/react-query'

export function useRooms() {
  return useQuery({
    queryKey: ['get-rooms'],
    queryFn: async () => {
      const response = await fetch('http://localhost:3333/rooms')
      const result: GetRoomsApiResponse = await response.json()

      return result
    },
  })
}
