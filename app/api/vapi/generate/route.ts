import {generateText} from "ai";
import {google} from "@ai-sdk/google";
import {getRandomInterviewCover} from "@/lib/utils";
import {db} from "@/firebase/admin";


export async function GET() {
    return Response.json({ success: true, data: 'Thank You!'}, { status: 200 });
}

export async function POST(request: Request) {
    const  { type, role, level, techstack, amount, userid } = await request.json();

    try {
        const { text:questions } = await generateText({
            model: google('gemini-2.0-flash-001'),
            prompt: `Prepare questions for a job interview...
                Role: ${role}.
                Experience level: ${level}.
                Tech stack: ${techstack}.
                Interview focus: ${type}.
                Number of questions: ${amount}.

                Please create natural, conversational interview questions that a human interviewer would actually ask.
                The questions should sound clear and friendly when spoken out loud.
                Avoid using special characters or symbols.

                Only return the questions in this exact format:
                ["Question 1", "Question 2", "Question 3"]
                Thank you! <3
        `,
        });
        const interview = {
            role, type, level,
            techstack: techstack.split(','),
            questions: JSON.parse(questions),
            userid: userid,
            finalize: true,
            coverImage: getRandomInterviewCover(),
            createAt: new Date().toISOString()
        }

        await db.collection("interviews").add(interview);

        return Response.json({ success: false, error }, { status: 500 });


    }catch(error) {
        console.log(error);

        return Response.json({ success: false, error }, { status: 500 });
    }
}