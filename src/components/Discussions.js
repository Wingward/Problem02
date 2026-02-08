"use client";
import { useState } from 'react';
import Discussion from './Discussion';
import { MOCK_DISCUSSIONS } from '@/data/discussions';

const Discussions = () => {
    const [discussions] = useState(MOCK_DISCUSSIONS);

    return (
        <div className="discussions-wrapper">
            <h2 className="discussions-header">
                Tartışmalar ({discussions.length})
            </h2>
            <ul className="discussion-list">
                {discussions.map((item) => (
                    <Discussion key={item.id} discussion={item} />
                ))}
            </ul>
        </div>
    );
};

export default Discussions;