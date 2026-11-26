<?php

namespace Database\Seeders;

use App\Models\Book;
use App\Models\Category;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        // [titre, auteur, isbn, catégorie, année, description]
        $books = [
            // Livres de la première liste
            ['Les Misérables', 'Victor Hugo', '9782253096344', 'Roman', 1862, null],
            ['Le Petit Prince', 'Antoine de Saint-Exupéry', '9782070612758', 'Jeunesse', 1943, null],
            ['Dune', 'Frank Herbert', '9782266320481', 'Science-fiction', 1965, null],
            ['Fondation', 'Isaac Asimov', '9782070360536', 'Science-fiction', 1951, null],
            ['Clean Code', 'Robert C. Martin', '9780132350884', 'Informatique', 2008, null],
            ['Sapiens', 'Yuval Noah Harari', '9782226257017', 'Histoire', 2011, null],
            ['Ainsi parlait Zarathoustra', 'Friedrich Nietzsche', '9782253067955', 'Philosophie', 1883, null],
            ['L\'Étranger', 'Albert Camus', '9782070360024', 'Roman', 1942, null],

            // Littérature africaine (ISBN provisoires à remplacer)
            ['Les Frasques d\'Ébinto', 'Amadou Koné', 'PROV-AFR-0001', 'Roman', 1975, 'Les aventures d\'un jeune homme face aux désillusions de la vie moderne.'],
            ['L\'Étrange Destin de Wangrin', 'Amadou Hampâté Bâ', 'PROV-AFR-0002', 'Roman', 1973, 'Les aventures d\'un interprète rusé de l\'Afrique-Occidentale française coloniale.'],
            ['Sous l\'orage', 'Seydou Badian', 'PROV-AFR-0003', 'Roman', 1957, 'Le conflit entre tradition et modernité dans une famille malienne.'],
            ['Maïmouna', 'Abdoulaye Sadji', 'PROV-AFR-0004', 'Roman', 1958, 'Le destin d\'une jeune Sénégalaise partie à Dakar.'],
            ['Les Bouts de bois de Dieu', 'Ousmane Sembène', 'PROV-AFR-0005', 'Roman', 1960, 'La grande grève des cheminots du Dakar-Niger en 1947-1948.'],
            ['L\'Enfant noir', 'Camara Laye', 'PROV-AFR-0006', 'Roman', 1953, 'Récit autobiographique de l\'enfance de l\'auteur en Guinée.'],
            ['Les Contes d\'Amadou Koumba', 'Birago Diop', 'PROV-AFR-0007', 'Contes', 1947, 'Recueil de contes issus de la tradition orale.'],
            ['Les Soleils des indépendances', 'Ahmadou Kourouma', 'PROV-AFR-0008', 'Roman', 1968, 'La chute d\'un prince malinké dans l\'Afrique des indépendances.'],
        ];

        foreach ($books as $index => [$title, $author, $isbn, $categoryName, $year, $description]) {
            Book::create([
                'title' => $title,
                'author' => $author,
                'isbn' => $isbn,
                'category_id' => Category::where('name', $categoryName)->value('id'),
                'published_year' => $year,
                'copies' => rand(1, 5),
                'status' => $index % 3 === 2 ? 'borrowed' : 'available',
                'description' => $description,
            ]);
        }
    }
}
