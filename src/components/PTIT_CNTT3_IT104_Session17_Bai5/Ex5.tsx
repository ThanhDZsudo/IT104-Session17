import React, { useState } from 'react'

export default function Ex5() {
    const [name, setName] = useState<string>('')
    return (
        <div>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder='Nhập nội dung'/>
            <p>{name}</p>
        </div>
    )
}