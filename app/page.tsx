import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        skywalkerwhack
      </h1>
      <p className="mb-4">
        自学系统底层与网络的老派互联网爱好者：写过小文件系统、搭过论坛，玩收音机和电键，也收集电影与音乐。
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
