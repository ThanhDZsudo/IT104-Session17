import React from 'react'

export default function Ex7() {
    const [selectedCity, setSelectedCity] = React.useState("");

    return (
        <div>
            <p>Thành phố: {selectedCity}</p>
            <select value={selectedCity} onChange={e => setSelectedCity(e.target.value)}>
                <option value="">-- Chọn thành phố --</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Hà Nam">Hà Nam</option>
                <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                <option value="Thanh Hóa">Thanh Hóa</option>
                <option value="Cau Mau">Cà Mau</option>
            </select>
        </div>
    )
}