import type { Context } from "@netlify/functions"
 
const notify = async (message: string): Promise<boolean> => {
  const webhook = process.env.DISCORD_WEBHOOK_URL
  if (!webhook) {
    console.error('DISCORD_WEBHOOK_URL no está configurada')
    return false
  }

  const body = { content: message }

  const resp = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!resp.ok) {
    const text = await resp.text().catch(() => '')
    console.error('Error sending message to discord', resp.status, text)
    return false
  }

  return true
}

    const onStar = ( payload: any): string => {

        let message: string = '';
        const { action, sender, repository } = payload;

        return `User ${ sender.login}  ${ action } star on ${ repository.full_name}`;
    }

    const onIssue =( payload: any ):string => {

        const { action, issue } = payload;

        if ( action === 'opened' ) {
            return `An issue was opened with this title ${ issue.title}`;
        }

        if ( action === 'closed' ) {
            return `An issue was closed by ${ issue.user.login}`;
        }

        if ( action === 'reopened' ) {
            return `An issue was reopened by ${ issue.user.login}`;
        }

        
        return `Unhanled action for the issue event ${ action }`;
            

    }

export default async (event: Request, _context: Context) => {

  const githubEvent = event.headers.get('x-github-event') ?? 'unknown'

  let payload: any = {}
  try {
    payload = await event.json()
  } catch (err) {
    console.error('Error parsing request body as JSON:', err)
  }

  let message: string;
  console.log('payload', payload);
  
  switch( githubEvent ) {

            case 'star':
                message = onStar( payload );
            break;

            case 'issues':
                message = onIssue(payload);
            break;

            default:
                message = `Unknown event ${ githubEvent}`;
                
        }
  
  
  try {
    const success = await notify( message )

    if (!success) {
      return new Response(JSON.stringify({ error: 'No se pudo enviar el mensaje a Discord' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ status: 'Done' }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('Excepción en github-discord function', error)
    return new Response(JSON.stringify({ error: 'Error interno de servidor' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
