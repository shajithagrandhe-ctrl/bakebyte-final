import { MorphGallery } from "@/components/ui/morph-gallery";
import collections from "@/src/cake-collections.json";

export function CakeCollections() {
  return (
    <div className="cake-collections">
      <nav className="collection-nav" aria-label="Cake categories">
        {collections.map((category) => (
          <a key={category.id} href={`#${category.id}`}>
            {category.name}
          </a>
        ))}
      </nav>
      {collections.map((category) => (
        <section
          className="cake-collection"
          id={category.id}
          key={category.id}
          aria-labelledby={`${category.id}-title`}
        >
          <div className="collection-heading">
            <h2 id={`${category.id}-title`}>{category.name}</h2>
            <p>{category.items.length} designs · Select a photo to inspect</p>
          </div>
          <MorphGallery items={category.items} tint="#382116" duration={0.85} />
        </section>
      ))}
    </div>
  );
}
