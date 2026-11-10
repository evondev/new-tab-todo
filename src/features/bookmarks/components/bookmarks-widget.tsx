import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../../components/icon-button";
import { WidgetCard } from "../../../components/widget-card";
import { SKELETON_TILES } from "../constants/skeleton-tiles";
import { useBookmarks } from "../hooks/use-bookmarks";
import type { Bookmark, BookmarkCategory } from "../types/bookmark";
import BookmarkFormModal from "./bookmark-form-modal";
import BookmarkItem from "./bookmark-item";
import CategoryFilter from "./category-filter";

export default function BookmarksWidget() {
  const { bookmarks, isLoading, addBookmark, editBookmark, deleteBookmark } = useBookmarks();
  const [activeCategory, setActiveCategory] = useState<BookmarkCategory>("daily");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);

  const visibleBookmarks = bookmarks.filter(
    (bookmark) => bookmark.category === activeCategory,
  );

  function openCreateModal(): void {
    setEditingBookmark(null);
    setIsModalOpen(true);
  }

  function openEditModal(bookmark: Bookmark): void {
    setEditingBookmark(bookmark);
    setIsModalOpen(true);
  }

  function handleSubmit(values: Parameters<typeof addBookmark>[0]): void {
    if (editingBookmark) {
      editBookmark(editingBookmark.id, values);
    } else {
      addBookmark(values);
    }
  }

  const addAction = (
    <IconButton icon={Plus} label="Thêm bookmark" onClick={openCreateModal} />
  );

  return (
    <WidgetCard
      title="Link nhanh"
      icon={
        <img
          src="/icons/bookmark.png"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      }
      action={addAction}
    >
      <BookmarkFormModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleSubmit}
        bookmark={editingBookmark}
      />

      <div className="mb-3">
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-4 gap-2" aria-busy="true">
          {SKELETON_TILES.map((index) => (
            <div key={index} className="flex flex-col items-center gap-1.5 p-2">
              <span className="h-9 w-9 animate-pulse rounded-full bg-background" />
              <span className="h-3 w-12 animate-pulse rounded-md bg-background" />
            </div>
          ))}
        </div>
      ) : visibleBookmarks.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          Chưa có bookmark nào ở mục này
        </p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-1">
          {visibleBookmarks.map((bookmark) => (
            <BookmarkItem
              key={bookmark.id}
              bookmark={bookmark}
              onEdit={openEditModal}
              onDelete={deleteBookmark}
            />
          ))}
        </ul>
      )}
    </WidgetCard>
  );
}
