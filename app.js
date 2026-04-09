const app = Vue.createApp({
    data() {
        return {
            showBooks: true,
            url: 'https://google.com',
            books: [
                {title: 'Book 1', author: 'author 1',isFav: true},
                {title: 'Book 2', author: 'author 2',isFav: false},
                {title: 'Book 3', author: 'author 3',isFav: true},
            ],
            title: 'The Final Empire',
            author: 'Ichami Brandon',
            age: 10,
            x: 0,
            y: 0
        }
    },
    methods: {
        changeTitle(tit) {
            this.title = tit
        },
        toggleShowBooks() {
            this.showBooks = !this.showBooks
        },
        handleEvent(e) {
            console.log(e.type)
        },
        handleMouseMove(e) {
            this.x = e.offsetX
            this.y = e.offsetY
        },
        toggleBookFav(book) {
            book.isFav = !book.isFav
        },
    },
    computed: {
        filteredBooks() {
            return this.books.filter((book) => book.isFav)
        }
    }
})

app.mount('#app')
