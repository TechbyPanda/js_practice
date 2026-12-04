function debounce(fn, delay) {
    let timerId;

    return function(...args) {
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    }
}

const searchApi = (query) => console.log(`Searching for: ${query}`);
const debouncedSearch = debounce(searchApi, 300);

debouncedSearch('a');
debouncedSearch('ab');
debouncedSearch('abc');
