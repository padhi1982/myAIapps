import React, { useState } from 'react';
import { VibeTheme, Post, Contact, User } from '../types';
import { MOCK_POSTS, MOCK_CONTACTS, MOCK_USER, USER_ID } from '../constants';
import { ChatAlt2Icon, HeartIcon } from './icons/SocialIcons';
import { SocialActionsModal } from './SocialActionsModal';
import { AdventurePlanner } from './AdventurePlanner';

interface SocialProps {
  theme: VibeTheme;
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const PostCard: React.FC<{ post: Post, author: Contact | { name: string, avatarUrl?: string }, theme: VibeTheme }> = ({ post, author, theme }) => (
    <div className={`p-4 rounded-2xl ${theme.primary}`}>
        <div className="flex items-start space-x-3">
            <img src={author.avatarUrl} alt={author.name} className="w-10 h-10 rounded-full shrink-0" />
            <div className="flex-1">
                <div className="flex items-baseline space-x-2">
                    <p className="font-bold">{author.name}</p>
                    <p className={`text-xs ${theme.textMuted}`}>{post.timestamp}</p>
                </div>
                <p className="mt-1 text-sm">{post.text}</p>
                <div className={`flex items-center space-x-4 mt-3 ${theme.textMuted}`}>
                    <div className="flex items-center space-x-1">
                        <HeartIcon className="w-4 h-4" />
                        <span className="text-xs">{post.likes}</span>
                    </div>
                     <div className="flex items-center space-x-1">
                        <ChatAlt2Icon className="w-4 h-4" />
                        <span className="text-xs">{post.comments}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ContactBubble: React.FC<{ contact: Contact, onClick: () => void }> = ({ contact, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center space-y-1 shrink-0 text-center w-16">
        <img src={contact.avatarUrl} alt={contact.name} className="w-14 h-14 rounded-full border-2 border-white/20 transition-transform hover:scale-105" />
        <p className="text-xs truncate w-full">{contact.name}</p>
    </button>
);

export const Social: React.FC<SocialProps> = ({ theme, user, setUser }) => {
    const [posts, setPosts] = useState(MOCK_POSTS);
    const [newPostText, setNewPostText] = useState('');
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

    const getAuthor = (authorId: string) => {
        if (authorId === USER_ID) {
            return { name: MOCK_USER.name, avatarUrl: MOCK_USER.avatarUrl };
        }
        return MOCK_CONTACTS.find(c => c.id === authorId) || { name: 'Unknown', avatarUrl: '' };
    };
    
    const handlePost = () => {
        if (!newPostText.trim()) return;

        const newPost: Post = {
            id: `p${Date.now()}`,
            authorId: USER_ID,
            text: newPostText,
            timestamp: 'Just now',
            likes: 0,
            comments: 0,
        };
        setPosts([newPost, ...posts]);
        setNewPostText('');
    };

    return (
        <>
            <div className={`p-4 md:px-6 space-y-6 ${theme.text} h-full`}>
                <div className="max-w-2xl mx-auto h-full flex flex-col">
                    <h2 className="text-2xl font-extrabold tracking-tight">The Circle</h2>
                    
                    <div className={`my-4 p-4 rounded-2xl ${theme.primary} space-y-3`}>
                        <textarea 
                            value={newPostText}
                            onChange={(e) => setNewPostText(e.target.value)}
                            placeholder="Post a vibe..."
                            className={`w-full p-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none resize-none focus:ring-2 transition ${theme.accent.replace('text-','focus:ring-')} text-sm`}
                            rows={3}
                        />
                        <button
                            onClick={handlePost}
                            className="w-full p-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors text-sm"
                        >
                            Post
                        </button>
                    </div>

                    <AdventurePlanner theme={theme} />

                    <div className="mt-6">
                        <h3 className="text-lg font-bold mb-3">Contacts</h3>
                        <div className="flex space-x-4 overflow-x-auto pb-3 -mb-3">
                            {MOCK_CONTACTS.map(contact => <ContactBubble key={contact.id} contact={contact} onClick={() => setSelectedContact(contact)} />)}
                        </div>
                    </div>

                    <div className="mt-6 flex-1 overflow-y-auto space-y-4 pb-4">
                        <h3 className="text-lg font-bold">Feed</h3>
                        {posts.map(post => {
                            const author = getAuthor(post.authorId);
                            if (!author) return null;
                            return <PostCard key={post.id} post={post} author={author} theme={theme} />
                        })}
                    </div>
                </div>
            </div>
            {selectedContact && (
                <SocialActionsModal 
                    contact={selectedContact}
                    user={user}
                    setUser={setUser}
                    theme={theme}
                    onClose={() => setSelectedContact(null)}
                />
            )}
        </>
    );
};