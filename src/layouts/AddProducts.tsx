import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AddProducts () {
	return (
		<form className="grid w-full max-w-sm items-center gap-3 ">
			<div className="">
				<Label htmlFor="products">Nama Produk</Label>
				<Input type="text" id="products" placeholder="products" />
			</div>
			<div className="">
				<Label htmlFor="deskripsi">Deskripsi</Label>
				<Input type="text" id="deskripsi" placeholder="deskripsi" />
			</div>
			<div className="">
				<Label htmlFor="harga">Harga</Label>
				<Input type="text" id="harga" placeholder="harga" />
			</div>
			<div className="">
				<Label htmlFor="picture">Gambar</Label>
				<Input id="picture" type="file" />
			</div>
			<div className="">
				<Button>Kirim</Button>
			</div>
		</form>
	)
}
