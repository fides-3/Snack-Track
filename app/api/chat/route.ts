// import {NextResponse} from 'next/server'
// import {GoogleGenerativeAI} from '@google/generative-ai'

// const genAI=new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

// export async function POST(req:Request){
//     try{
//     const {message}=await req.json()
//     const model=genAI.getGenerativeModel({
//         model:'gemini-1.5-flash'})
//     const result=await model.generateContent(message)  
//     const reply=result.response.text() 
//     return NextResponse.json({reply}) 
   
// }catch(error){
//     return NextResponse.json({error:'Something went wrong'},{status:500})

// }

// }



import {NextResponse} from 'next/server'
import {GoogleGenerativeAI} from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

export async function POST(req: Request) {
    try {
        const { message } = await req.json()
        const model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash'
        })

        // Check for empty message to prevent an immediate error
        if (!message || typeof message !== 'string' || message.trim() === '') {
            return NextResponse.json({ error: 'Message cannot be empty.' }, { status: 400 })
        }

        const result = await model.generateContent(message) 
        const reply = result.response.text() 
        return NextResponse.json({ reply }) 
    
    } catch(error) {
        // 🔑 THIS IS THE CRITICAL CHANGE: Log the actual error object
        console.error('Gemini API/Server Error:', error) 
        
        // Return a generic 500 response to the client
        return NextResponse.json({ error: 'Internal server error. Check server logs for details.' }, { status: 500 })
    }
}