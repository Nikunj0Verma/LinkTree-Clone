import clientPromise from "@/lib/mongodb"

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function POST(request) {
    try {
        const body = await request.json()
        const rawHandle = body?.handle?.toString()?.trim()

        if (!rawHandle) {
            return Response.json(
                { success: false, error: true, message: "Handle is required.", result: null },
                { status: 400 }
            )
        }

        const normalizedHandle = rawHandle.toLowerCase()
        const client = await clientPromise
        const db = client.db("LinkTree")
        const collection = db.collection("links")

        const existing = await collection.findOne({
            handle: { $regex: `^${escapeRegExp(normalizedHandle)}$`, $options: "i" }
        })

        if (existing) {
            return Response.json(
                {
                    success: false,
                    error: true,
                    message: "This LinkTree handle is already taken. Please choose a different handle.",
                    result: null
                },
                { status: 409 }
            )
        }

        const result = await collection.insertOne({
            ...body,
            handle: rawHandle,
            createdAt: new Date()
        })

        return Response.json(
            {
                success: true,
                error: false,
                message: "Your LinkTree has been generated successfully!",
                result: result
            },
            { status: 201 }
        )
    } catch (error) {
        console.error(error)
        return Response.json(
            { success: false, error: true, message: "Server error.", result: null },
            { status: 500 }
        )
    }
}