import React from 'react'

export default function Ex1() {
    const [name, setName] = React.useState<string>("Nguyễn Tiến Thành")
    return (
        <h2>Họ và tên: {name}</h2>
    )
}