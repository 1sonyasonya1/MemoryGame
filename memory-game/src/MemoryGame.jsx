import './MemoryGame.css';
import _ from 'lodash';
import { useState } from 'react';

export default function MemoryGame({ images }) {
    const allCards = images.flatMap((image, index) => {
        const id1 = index * 2;
        const id2 = index * 2 + 1;

        return [
            {
                id: id1,
                pairId: index,
                image: image,
                isOpen: false,
                matched: false
            },
            {
                id: id2,
                pairId: index,
                image: image,
                isOpen: false,
                matched: false
            }
        ];
    });

    const [cards, setCards] = useState(() => _.shuffle(allCards));
    const [selectedIds, setSelectedIds] = useState([]);
    const [isLocked, setIsLocked] = useState(false);

    function checkMatches(newSelectedId) {
        if (newSelectedId.length !== 2) return;
        setIsLocked(true);

        const card1 = cards.find(c => c.id === newSelectedId[0])
        const card2 = cards.find(c => c.id === newSelectedId[1])

        if (card1.pairId === card2.pairId) {
            setCards(prev => prev.map((card) => (
                card.pairId === card1.pairId ?
                    { ...card, matched: true } : card
            )))
            setIsLocked(false);
        } else {
            closeCards(card1.id, card2.id);
        }

        setSelectedIds([]);
    }

    function closeCards(id1, id2) {
        setTimeout(() => {
            setCards(prev => prev.map((card) =>
                card.id === id1 || card.id === id2 ?
                    { ...card, isOpen: false } : card
            ))
            setIsLocked(false)
        }, 1000)
    }

    function openCard(cardId) {
        if (isLocked) return;
        const card = cards.find(c => c.id === cardId);

        if (card.matched || card.isOpen) return;
        if (selectedIds.includes(cardId) || selectedIds.length >= 2) return;

        setCards(prev => prev.map((card) =>
            card.id === cardId ? { ...card, isOpen: true } : card
        ))
        setSelectedIds(prev => {
            const newSelectedId = [...prev, cardId];
            if (newSelectedId.length === 2) {
                checkMatches(newSelectedId);
            }
            return newSelectedId;
        })

    }

    return (
        <div className="wrapper">
            <h1>MemoryGame</h1>
            <div className="cards">
                {cards.map((card) =>
                    <div
                        className={`card ${isLocked ? 'disabled' : ''}`}
                        key={card.id}
                        onClick={() => openCard(card.id)}>
                        {card.isOpen && <img src={card.image}></img>}
                    </div>
                )}
            </div>
        </div>
    )
}