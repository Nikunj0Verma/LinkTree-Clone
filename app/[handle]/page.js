import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation"

export default async function Page({ params }) {
    const handle = (await params).handle
    const client = await clientPromise
    const db = client.db("LinkTree")
    const collection = db.collection("links")

    const item = await collection.findOne({ handle: handle })
    if (!item) {
        return notFound()
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 via-gray-100 to-gray-400 flex justify-center items-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Profile Section */}
                <div className="flex flex-col items-center mb-10">
                    {/* Profile Image */}
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-yellow-300 shadow-lg mb-6 bg-yellow-400 flex items-center justify-center">
                        {item.pic ? (
                            <img
                                src="https://media.licdn.com/dms/image/v2/D5603AQHQc_dtFcJ9Jg/profile-displayphoto-crop_800_800/B56Z2sHgwOHQAI-/0/1776709149406?e=1785369600&v=beta&t=cVbgxSLNeMPiaf2xGtrj8OII9adciEPOGuopRXsP7Ls"
                                alt={`@${item.handle}`}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-3xl">📌</span>
                        )}
                    </div>

                    {/* Handle */}
                    <h1 className="font-bold text-2xl text-gray-900 mb-2">@{item.handle}</h1>

                    {/* Description */}
                    {item.desc && (
                        <p className="text-center text-gray-600 text-sm px-4 leading-relaxed">
                            {item.desc}
                        </p>
                    )}
                </div>

                {/* Links Section */}
                <div className="space-y-3">
                    {item.links && item.links.length > 0 ? (
                        item.links.map((linkItem, index) => (
                            <Link
                                key={index}
                                href={linkItem.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="w-full bg-white rounded-xl mb-4 px-6 py-4 shadow-md hover:shadow-lg hover:bg-gray-50 active:scale-95 transition-all duration-200 border border-gray-200 flex items-center justify-between group">
                                    <div className="flex-1 text-left">
                                        <p className="font-medium text-gray-700 text-center">{linkItem.link}</p>
                                        {linkItem.description && (
                                            <p className="text-xs text-gray-500 mt-1">{linkItem.description}</p>
                                        )}
                                    </div>
                                    <span className="text-gray-400 group-hover:text-gray-600 transition-colors ml-3">⋮</span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <p className="text-center text-gray-500 py-8">No links available</p>
                    )}
                </div>

                {/* Footer */}
                {item.links && item.links.length > 0 && (
                    <div className="mt-12 text-center">
                        <p className="text-sm text-gray-600 font-medium">Join {item.handle} on Linktree today</p>
                    </div>
                )}
            </div>
        </div>
    )
}