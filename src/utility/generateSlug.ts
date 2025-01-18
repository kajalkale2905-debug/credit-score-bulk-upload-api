const generateSlug = (str: string, options: {
    lowercase?: boolean;
    trim?: boolean;
    removedspecial?: boolean;
    replacewithhyphens?: boolean;
    firstThreeUppercase?: boolean;
} = {}): string => { 
    let slug = str;

    if (options.lowercase) {
        slug = slug.toLowerCase();
    }
    if (options.trim) {
        slug = slug.trim();
    }
    if (options.removedspecial) {
        slug = slug.replace(/[^a-z0-9A-Z\s-]/g, ''); 
    }
    if (options.replacewithhyphens) {
        slug = slug.replace(/\s+/g, '-');
    }

    slug = slug.replace(/\s+/g, '-'); 
    slug = slug.replace(/_+/g, '-'); 

    if (options.firstThreeUppercase) {
        slug = slug.slice(0, 3).toUpperCase() + slug.slice(3); 
    }
    slug = slug.replace(/--+/g, '-'); 
    slug = slug.replace(/^-+|-+$/g, ''); 

    return slug;
};

export default generateSlug;
