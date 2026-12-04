import React, { useState, useEffect } from 'react';
import { getApiBaseUrl, getFirebaseIdToken } from '../../services/backendApi';
import { toastService } from '../../utils/toast';
import { Button, Card, Chip, PageHeader, Skeleton, Tabs } from '../../components/ui';

interface PostItem {
  _id: string;
  title: string;
  content: string;
  author?: { username?: string };
  topic?: { name?: string };
  createdAt: string;
}

const TOPICS_SUMMARY = [
  { name: 'Phishing & SMS', count: 138, color: '#7C5CF0' },
  { name: 'UPI & banking', count: 96, color: '#F2683C' },
  { name: 'Job & task scams', count: 64, color: '#3451F0' },
  { name: 'Shopping', count: 52, color: '#2FA866' },
  { name: 'Help & recovery', count: 41, color: '#E8B21C' },
];

const PostsManager: React.FC = () => {
  const [tab, setTab] = useState<'posts' | 'comments' | 'topics'>('posts');
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/posts?page=1&limit=15`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      }
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/posts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toastService.success('Post removed.');
        setPosts((prev) => prev.filter((p) => p._id !== id));
      }
    } catch {
      toastService.error('Could not remove post.');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        isAdmin
        title="Content"
        actions={
          <Tabs
            variant="segmented"
            ariaLabel="Content type"
            value={tab}
            onChange={(v) => setTab(v as 'posts' | 'comments' | 'topics')}
            items={[
              { id: 'posts', label: 'Posts' },
              { id: 'comments', label: 'Comments' },
              { id: 'topics', label: 'Topics' },
            ]}
          />
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-8 flex flex-col gap-2.5">
          {loading ? (
            <Skeleton rows={4} />
          ) : posts.length === 0 ? (
            <Card>
              <p className="text-[14px] text-secondary dark:text-secondary-dark m-0 py-4">
                No posts in the moderation queue.
              </p>
            </Card>
          ) : (
            posts.map((post) => (
              <article
                key={post._id}
                className="bg-surface rounded-[22px] p-5 flex flex-wrap items-start gap-3.5 dark:bg-surface-dark"
              >
                <div className="flex-1 min-w-[260px] flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-secondary dark:text-secondary-dark">
                    <b className="text-ink dark:text-ground">
                      {post.author?.username || 'Member'}
                    </b>
                    <span>· {new Date(post.createdAt).toLocaleDateString('en-IN')}</span>
                    {post.topic?.name && <Chip tone="neutral">{post.topic.name}</Chip>}
                  </div>
                  <span className="font-display text-[19px] font-bold text-ink dark:text-ground">
                    {post.title}
                  </span>
                  <span className="text-[14px] text-[#2E3238] dark:text-secondary-dark line-clamp-2">
                    {post.content}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <Button
                    variant="tint"
                    tint="mint"
                    size="xs"
                    onClick={() => toastService.success('Post verified.')}
                  >
                    Keep + verify
                  </Button>
                  <Button
                    variant="destructive"
                    size="xs"
                    onClick={() => handleDelete(post._id)}
                  >
                    Remove
                  </Button>
                </div>
              </article>
            ))
          )}
        </section>

        <Card title="Topics" className="lg:col-span-4 gap-3.5">
          {TOPICS_SUMMARY.map((topic) => (
            <div
              key={topic.name}
              className="flex items-center gap-2.5 py-2 border-t border-line dark:border-line-dark"
            >
              <span
                className="w-3 h-3 rounded-[4px] shrink-0"
                style={{ backgroundColor: topic.color }}
              />
              <span className="flex-1 text-[14px] text-ink dark:text-ground">{topic.name}</span>
              <span className="text-[13px] text-secondary dark:text-secondary-dark tabular-nums">
                {topic.count} posts
              </span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default PostsManager;
