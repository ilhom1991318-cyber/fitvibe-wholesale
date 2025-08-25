import React from 'react';
import get from "lodash/get";

async function getArticle(slug) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages?filter[alias]=${slug}&include=file&_f=json&_l=ru`)

    if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error('Failed to fetch data')
    }

    return res.json()
}

export default async function Page({params}){
    const data = await getArticle(params.slug);
    const item = get(data, 'data[0]');
    return(
        <div className='container'>
            {item && (
                <div className="editor-content py-10 max-w-[900px] m-auto">
                    {get(item, 'file.thumbnails.normal.src') && (
                        <img src={get(item, 'file.thumbnails.normal.src')} alt="" style={{
                            maxWidth: "100%",
                            margin: '0 auto 20px'
                        }}/>
                    )}
                    <article>
                        <h2 className='font-bold text-center text-[32px]'>{get(item, 'translate.title')}</h2>
                    </article>
                    <div dangerouslySetInnerHTML={{__html: item.translate.content}}></div>
                </div>
            )}
        </div>
    )
}
