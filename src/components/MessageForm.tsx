import React, {useState} from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

const MessageForm = () => {

    const [message, setMessage] = useState<string>('');
    const [delay, setDelay] = useState<number>(10);
    const [isSending, setIsSending] = useState<boolean>(false);
    const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
    const [SentMessage, setSentMessage] = useState<string>('');

    const handleSendMessage = () => {
        setIsSending(true);

        const id = setTimeout(() => {
            setSentMessage(message);
            setMessage('');
            setIsSending(false);
        }, delay * 1000);

        setTimerId(id);
    }

    const handleCancelMessage = () => {
        if (timerId) clearTimeout(timerId);
        setIsSending(false);
    }
            

  return (
    <div className='max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4'>
        <h2 className='text-2xl font-bold text-gray-800 '>Dm Delay Button</h2>

        <Textarea placeholder='Type yor message...'
         value = {message}
         onChange={(e) => setMessage(e.target.value)} />

        <input type='number' placeholder='Delay in seconds' value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending} />

        {!isSending ? (
            <Button className='w-full bg-blue-500' onClick={handleSendMessage}>
            Sent with delay
        </Button>
        ) : (
            <Button className='w-full bg-pink-500' variant='destructive' onClick={handleCancelMessage}>
            Cancel Sending
        </Button>
        )
        }
        {SentMessage && (
            <div className='bg-green-100 border rounded p-3 text-green-9900'>
                <p className='font-semibold'>Message Sent:</p>
                <p>{SentMessage}</p>
            </div>
        )}
        
    </div>
  )
}

export default MessageForm