

export async function generateMetadata({params}) {
    const { id } = await params;
    return {
        'title': `Post ${id} | My blog`
    }
};

export default async function Blogs({params}){
    const { id } = await params;
    return(
        <div className="flex font-bold text-4xl justify-center flex-col-reverse items-center p-7 h-100 ">
            <h1>{`Blog ${id} `}</h1> 
            <br/>
            <h1>This is A blog!</h1>
        </div>
    );
}