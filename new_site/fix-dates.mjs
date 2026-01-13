import fs from 'fs';
import path from 'path';

function fixDates() {
    const blogDir = 'src/content/blog';
    const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));

    for (const file of files) {
        const filePath = path.join(blogDir, file);
        const match = file.match(/^(\d{4}-\d{1,2}-\d{1,2})-/);

        if (match) {
            const dateStr = match[1];
            let content = fs.readFileSync(filePath, 'utf-8');

            // simple frontmatter check
            if (!content.match(/^date:/m)) {
                if (content.match(/^title:.*$/m)) {
                    content = content.replace(/^(title:.*)$/m, `$1\ndate: ${dateStr}`);
                } else {
                    content = content.replace(/^---\n/, `---\ndate: ${dateStr}\n`);
                }

                fs.writeFileSync(filePath, content);
                console.log(`Fixed date for ${file}`);
            }
        }
    }
}

fixDates();
