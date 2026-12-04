import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { communityService } from '../services/backendApi';
import { toastService } from '../utils/toast';
import PostCard from './community/PostCard';
import {
  BackLink,
  Button,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  Select,
  Skeleton,
  Tabs,
  TextArea,
  TextField,
} from './ui';

interface Topic {
  _id: string;
  name: string;
  description: string;
  postCount: number;
}

interface Author {
  _id: string;
  username: string;
}

interface Post {
  _id: string;
  title: string;
  content: string;
  author: Author;
  topic: Topic;
  tags: string[];
  likes: string[];
  views: number;
  createdAt: string;
  commentCount?: number;
}

interface Comment {
  _id: string;
  content: string;
  author: Author;
  createdAt: string;
}

export default function Community() {
  const { user } = useAuth();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'views'>('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', topicId: '', tags: '' });
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    communityService.initializeTopics().catch(() => {});
    communityService
      .getTopics()
      .then((data) => setTopics(Array.isArray(data) ? data : []))
      .catch(() => setTopics([]));
  }, []);

  useEffect(() => {
    if (selectedPost) return;
    setLoading(true);
    communityService
      .getPosts({
        topicId: selectedTopic === 'all' ? undefined : selectedTopic,
        page: 1,
        limit: 20,
        sort: sortBy,
      })
      .then((data) => setPosts(Array.isArray(data.posts) ? data.posts : []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [selectedTopic, sortBy, selectedPost]);

  const openPost = async (postId: string) => {
    try {
      const data = await communityService.getPostDetails(postId);
      setSelectedPost(data.post);
      setComments(Array.isArray(data.comments) ? data.comments : []);
    } catch {
      toastService.error('Unable to load post details.');
    }
  };

  const handleVote = async (postId: string) => {
    if (!user) {
      toastService.info('Sign in to upvote posts.');
      return;
    }
    try {
      const res = await communityService.likePost(postId);
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likes: res.likes || p.likes } : p))
      );
      if (selectedPost?._id === postId && res.likes) {
        setSelectedPost({ ...selectedPost, likes: res.likes });
      }
    } catch {
      toastService.error('Could not update vote.');
    }
  };

  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.content || !newPost.topicId) {
      toastService.error('Please fill in title, topic, and what happened.');
      return;
    }
    if (!user) {
      toastService.error('Please sign in to post.');
      return;
    }
    try {
      const created = await communityService.createPost({
        title: newPost.title,
        content: newPost.content,
        topicId: newPost.topicId,
        tags: newPost.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setPosts((prev) => [created, ...prev]);
      setShowNewPostModal(false);
      setNewPost({ title: '', content: '', topicId: '', tags: '' });
      toastService.success('Post shared with the community.');
    } catch {
      toastService.error('Failed to create post.');
    }
  };

  const handleCreateComment = async () => {
    if (!newComment.trim() || !selectedPost) return;
    if (!user) {
      toastService.error('Please sign in to comment.');
      return;
    }
    try {
      const comment = await communityService.createComment(selectedPost._id, newComment.trim());
      setComments((prev) => [comment, ...prev]);
      setNewComment('');
      toastService.success('Reply posted.');
    } catch {
      toastService.error('Failed to post reply.');
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const diffMs = Date.now() - new Date(dateString).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  if (selectedPost) {
    return (
      <div className="flex flex-col gap-5">
        <BackLink to="/app/community" label="All discussions" />
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          className="text-left text-[14px] font-semibold text-accent hover:underline w-fit"
        >
          ← Back to feed
        </button>
        <PostCard
          author={selectedPost.author?.username || 'Member'}
          timeAgo={formatTimeAgo(selectedPost.createdAt)}
          topic={selectedPost.topic?.name}
          title={selectedPost.title}
          excerpt={selectedPost.content}
          votes={selectedPost.likes?.length || 0}
          voted={Boolean(user && selectedPost.likes?.includes(user.id))}
          commentCount={comments.length}
          onVote={() => handleVote(selectedPost._id)}
        >
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a helpful reply…"
                className="flex-1 h-11 px-4 rounded-full bg-surface border border-border text-[14px] text-ink focus:outline-none dark:bg-surface-dark dark:border-line-dark dark:text-ground"
              />
              <Button size="sm" onClick={handleCreateComment}>
                Reply
              </Button>
            </div>
            {comments.map((c) => (
              <div
                key={c._id}
                className="flex items-start gap-2.5 pt-2 border-t border-border/50 text-[14px] dark:border-line-dark"
              >
                <span className="w-7 h-7 rounded-full bg-lilac text-lilac-ink flex items-center justify-center text-[12px] font-semibold shrink-0">
                  {(c.author?.username?.[0] || 'U').toUpperCase()}
                </span>
                <div>
                  <b className="font-semibold text-ink dark:text-ground mr-1.5">
                    {c.author?.username || 'Member'}
                  </b>
                  <span className="text-ink dark:text-ground">{c.content}</span>
                </div>
              </div>
            ))}
          </div>
        </PostCard>
      </div>
    );
  }

  const visiblePosts = posts.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q);
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="What people are seeing"
        subline="Real scam attempts shared by people across India, checked by moderators."
        actions={
          <button
            type="button"
            onClick={() => setShowNewPostModal(true)}
            className="h-12 px-6 rounded-full bg-[#F2683C] text-ink font-semibold text-[15px] hover:opacity-90 transition-opacity walrus-focus"
          >
            Share what happened
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <nav aria-label="Topics" className="lg:col-span-3 flex flex-col gap-1">
          <span className="text-[13px] font-semibold text-secondary px-3 pb-2 dark:text-secondary-dark">
            TOPICS
          </span>
          <button
            type="button"
            onClick={() => setSelectedTopic('all')}
            className={`flex items-center justify-between min-h-[44px] px-3 rounded-row text-[14px] transition-colors ${
              selectedTopic === 'all'
                ? 'bg-surface font-semibold text-ink dark:bg-surface-dark dark:text-ground'
                : 'text-ink hover:bg-surface/60 dark:text-ground'
            }`}
          >
            <span>All topics</span>
            <span className="text-[12px] text-secondary dark:text-secondary-dark">
              {posts.length}
            </span>
          </button>
          {topics.map((topic) => (
            <button
              key={topic._id}
              type="button"
              onClick={() => setSelectedTopic(topic._id)}
              className={`flex items-center justify-between min-h-[44px] px-3 rounded-row text-[14px] transition-colors ${
                selectedTopic === topic._id
                  ? 'bg-surface font-semibold text-ink dark:bg-surface-dark dark:text-ground'
                  : 'text-ink hover:bg-surface/60 dark:text-ground'
              }`}
            >
              <span className="truncate">{topic.name}</span>
              <span className="text-[12px] text-secondary dark:text-secondary-dark tabular-nums">
                {topic.postCount}
              </span>
            </button>
          ))}
        </nav>

        <section className="lg:col-span-6 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tabs
              variant="pills"
              ariaLabel="Sort discussions"
              value={sortBy}
              onChange={(v) => setSortBy(v as 'recent' | 'popular' | 'views')}
              items={[
                { id: 'recent', label: 'Recent' },
                { id: 'popular', label: 'Popular' },
                { id: 'views', label: 'Most viewed' },
              ]}
            />
            <label htmlFor="community-search" className="sr-only">
              Search discussions
            </label>
            <input
              id="community-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions…"
              className="h-10 w-full sm:w-60 px-4 rounded-full bg-surface text-[14px] text-ink border-0 focus:outline-none focus:ring-2 focus:ring-accent/45 dark:bg-surface-dark dark:text-ground"
            />
          </div>

          {loading ? (
            <Skeleton rows={4} />
          ) : visiblePosts.length === 0 ? (
            <EmptyState
              icon="?"
              tone="peach"
              title="No posts yet"
              text="Share a scam attempt you saw so others know what to watch out for."
              action={
                <Button size="sm" onClick={() => setShowNewPostModal(true)}>
                  Share what happened
                </Button>
              }
            />
          ) : (
            visiblePosts.map((post) => (
              <PostCard
                key={post._id}
                author={post.author?.username || 'Member'}
                timeAgo={formatTimeAgo(post.createdAt)}
                topic={post.topic?.name}
                title={post.title}
                excerpt={post.content}
                votes={post.likes?.length || 0}
                voted={Boolean(user && post.likes?.includes(user.id))}
                commentCount={post.commentCount || 0}
                onVote={() => handleVote(post._id)}
                onCommentClick={() => openPost(post._id)}
                onShareClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  toastService.success('Link copied.');
                }}
                onFlagClick={() => toastService.info('Post flagged for moderator review.')}
              />
            ))
          )}
        </section>

        <aside className="lg:col-span-3 flex flex-col gap-4">
          <section className="bg-peach rounded-3xl p-6 flex flex-col gap-1 dark:bg-peach-dark">
            <h2 className="font-display text-[20px] font-bold text-ink dark:text-ground m-0 mb-2">
              Active topics
            </h2>
            {topics.length === 0 ? (
              <span className="text-[14px] text-peach-ink dark:text-peach-ink-dark pt-2 border-t border-[#F5C6A8] dark:border-peach-ink/30">
                No topics yet.
              </span>
            ) : (
              [...topics]
                .sort((a, b) => (b.postCount || 0) - (a.postCount || 0))
                .slice(0, 4)
                .map((topic) => (
                  <button
                    key={topic._id}
                    type="button"
                    onClick={() => setSelectedTopic(topic._id)}
                    className="flex items-center justify-between gap-3 py-2.5 border-t border-[#F5C6A8] text-[14px] text-left bg-transparent border-x-0 border-b-0 cursor-pointer hover:opacity-80 dark:border-peach-ink/30"
                  >
                    <span className="text-ink dark:text-ground">{topic.name}</span>
                    <span className="font-semibold text-peach-ink dark:text-peach-ink-dark tabular-nums">
                      {topic.postCount || 0} posts
                    </span>
                  </button>
                ))
            )}
          </section>

          <Card title="House rules">
            <p className="text-[14px] leading-[1.55] text-secondary dark:text-secondary-dark m-0">
              Hide phone numbers and OTPs before posting. Be kind to people who got caught — it
              happens to anyone.
            </p>
          </Card>
        </aside>
      </div>

      <Modal
        open={showNewPostModal}
        onClose={() => setShowNewPostModal(false)}
        title="Share what happened"
        description="Warn others about a scam message, link, or call you received."
        actions={
          <>
            <Button variant="secondary" onClick={() => setShowNewPostModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreatePost}>Post to community</Button>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          <TextField
            label="Title"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            placeholder="e.g. Fake electricity-bill SMS"
          />
          <Select
            label="Topic"
            value={newPost.topicId}
            onChange={(e) => setNewPost({ ...newPost, topicId: e.target.value })}
            options={[
              { value: '', label: 'Select a topic' },
              ...topics.map((t) => ({ value: t._id, label: t.name })),
            ]}
          />
          <TextArea
            label="What happened?"
            rows={4}
            value={newPost.content}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
            placeholder="Describe the message or call (hide personal OTPs or phone numbers)…"
          />
        </div>
      </Modal>
    </div>
  );
}
