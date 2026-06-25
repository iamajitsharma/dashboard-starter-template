type PageHeadingProps = {
    title:string;
    description:string;
}

export default function PageHeading({ title, description }: PageHeadingProps) {
    return (
        <div>
            <h1 className="">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
        </div>
    )
}