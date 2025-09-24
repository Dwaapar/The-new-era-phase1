type EventCallback<T = any> = (data: T) => void

interface EventMap {
  'user:login': { userId: string; email: string }
  'user:logout': { userId: string }
  'asset:download': { assetId: string; userId: string }
  'workflow:run': { workflowId: string; userId: string }
  'affiliate:click': { linkId: string; ip?: string }
  'agent:chat': { agentId: string; userId: string; message: string }
  'guide:complete': { guideId: string; userId: string; result: any }
  'service:book': { serviceId: string; userId: string; datetime: string }
}

class EventBus {
  private listeners: Map<string, Set<EventCallback>> = new Map()

  subscribe<K extends keyof EventMap>(
    event: K,
    callback: EventCallback<EventMap[K]>
  ): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    
    this.listeners.get(event)!.add(callback)
    
    return () => {
      this.listeners.get(event)?.delete(callback)
    }
  }

  emit<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data)
        } catch (error) {
          console.error(`Error in event callback for ${event}:`, error)
        }
      })
    }
    
    // Persist important events to database
    this.persistEvent(event, data)
  }

  private async persistEvent<K extends keyof EventMap>(
    event: K,
    data: EventMap[K]
  ): Promise<void> {
    try {
      await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_type: event, payload: data })
      })
    } catch (error) {
      console.error('Failed to persist event:', error)
    }
  }
}

export const eventBus = new EventBus()