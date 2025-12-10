export async function salvarFeedbackOffline(feedback) {
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    const registration = await navigator.serviceWorker.ready;
    const cache = await caches.open('feedbacks');
    await cache.put(
      new Request(`feedback-${Date.now()}`),
      new Response(JSON.stringify(feedback))
    );
    registration.sync.register('send-feedback');
    console.log('Feedback salvo para envio offline:', feedback);
  } else {
    await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback)
    });
  }
}
