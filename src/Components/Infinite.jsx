import React, { useState, useEffect, useRef, useCallback } from "react";

export default function InfinitePosts() {
  const [items, setItems] = useState([]);      // loaded items
  const [page, setPage] = useState(1);         // current page
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef(null);

  // fetch function: append results
  const fetchPage = useCallback(async (pageNum) => {
    setLoading(true);
    try {
      const limit = 10;
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageNum}&_limit=${limit}`
      );
      const data = await res.json();
      setItems(prev => [...prev, ...data]);
      // if returned fewer than limit, no more pages
      setHasMore(data.length === limit);
    } catch (err) {
      console.error("Fetch error:", err);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, []);

  // Trigger fetch when `page` changes
  useEffect(() => {
    fetchPage(page);
  }, [page, fetchPage]);

  // Observer callback for last item
  const lastItemRef = useCallback(node => {
    if (loading) return; // don't observe while loading
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prev => prev + 1);
      }
    }, { rootMargin: "200px" }); // start loading before it fully appears
    
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 20 }}>
      <h2>Infinite Posts (demo)</h2>

      <div>
        {items.map((item, idx) => {
          // attach ref to last item
          if (idx === items.length - 1) {
            return (
              <div
                key={item.id}
                ref={lastItemRef}
                style={{ padding: 12, borderBottom: "1px solid #eee" }}
              >
                <strong>{item.id}.</strong> {item.title}
              </div>
            );
          }
          return (
            <div key={item.id} style={{ padding: 12, borderBottom: "1px solid #eee" }}>
              <strong>{item.id}.</strong> {item.title}
            </div>
          );
        })}
      </div>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {!hasMore && <p style={{ textAlign: "center" }}>No more items</p>}
    </div>
  );
}
