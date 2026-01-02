import React from 'react'
import './HomePage.css'
import { Menu, User, ShoppingBag, Search, ArrowDown, ArrowUpRight } from 'lucide-react'


function HomePage() {

    return (
        <div>
            <nav className='d-flex align-items-center justify-content-between p-3 border border-bottom-2'>
                <Menu size={28} />

                <h1 className=''>STYLEHIVE</h1>

                <ul className=' list-group  list-group-horizontal d-flex align-items-center justify-content-between gap-2'>
                    <li className='list-group-item border-0 fs-5'>About Us</li>
                    <li className='list-group-item border-0 fs-5'>Blog</li>
                    <li className='list-group-item border-0 fs-5'>FAQ</li>
                    <li className='list-group-item border-0'><User size={24} /></li>
                    <li className='list-group-item border-0'><ShoppingBag size={24} /></li>
                </ul>
            </nav>
            <nav className='d-flex align-items-center justify-content-between gap-4 p-2'>
                <div className="input-group flex-nowrap border border-2 rounded-pill p-1 w-50">
                    <input type="text" className="form-control border-0" placeholder="Seacrh Products" />
                    <span className="input-group-text rounded-circle p-2"><Search size={18} /></span>
                </div>
                <div className="input-group flex-nowrap border border-2 rounded-pill p-1 w-25">
                    <input type="text" className="form-control border-0" placeholder="Category" />
                    <span className="input-group-text rounded-circle p-2"><ArrowDown size={18} /></span>
                </div>
                <ul className="nav flex-nowrap overflow-auto gap-2 w-50">
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">New Arrivals</a>
                    </li>
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">Sales</a>
                    </li>
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">Man</a>
                    </li>
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">Women</a>
                    </li>
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">Kids</a>
                    </li>
                    <li className="nav-item rounded-pill border  text-center">
                        <a className="nav-link text-dark" href="#">Shoppings</a>
                    </li>

                </ul>
            </nav>

            <div className="hero d-flex justify-content-between p-3 px-5 gap-3">
                <div className="hero-text" style={{ width: "55%" }}>
                    <h1 style={{ fontSize: '60px' }}>Unleash Your Style <br /> Shop The Latest <br /> Trends</h1>
                    <p className='fs-5 mt-4'>Discover the latest trends & express your style effortlessly. Shop exclusive <br /> collections with premuim design, just for you.</p>
                    <div className="btn-group fs-4 mt-4">
                        <button className='rounded-pill p-2 px-5 bg-black text-white border-0'>Shop Now</button>
                        <button className='rounded-circle p-2 bg-black text-white border-0'><ArrowUpRight size={34} /></button>
                    </div>
                    <div className="follower d-flex justify-content-between align-itmes-center" style={{ marginTop: "80px" }}>
                        <div className="reviews">
                            <h2>25 Million+</h2>
                            <p className='fs-5'>real Reviews from our happy customers. <br /> See what fashion lovers are saying about <br /> quality, style and service</p>
                        </div>
                        <div className="review-image bg-dark">
                            {/* <img className='img-fluid' src="https://i.pinimg.com/1200x/df/fe/70/dffe70d3dcd65113477b021fc8aea304.jpg" alt="" /> */}
                        </div>
                    </div>
                </div>
                <div className="hero-image" style={{
                    width: "45%",
                    backgroundImage: `url(${"https://i.pinimg.com/736x/b4/c5/62/b4c5621cfb7ab2b5e2b011f50cfe1bb1.jpg"})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderRadius: "30px"
                }}>
                    {/* <img className='img-fluid rounded ' src="https://i.pinimg.com/736x/b4/c5/62/b4c5621cfb7ab2b5e2b011f50cfe1bb1.jpg" alt="" /> */}
                </div>
            </div>

            <div className="outfit-show d-flex justify-content-between container-fluid p-2 px-5">
                <div className="outfit-image" style={{
                    width: "450px",
                    height: "250px",
                    overflow: "hidden",
                    borderRadius: "25px"
                }}>
                    <img className='img-fluid' src="https://i.pinimg.com/736x/95/48/24/954824f9a6e4a871dff6d594b0fc01b9.jpg" alt="" />
                </div>
                <div className="outfit-image" style={{
                    width: "450px",
                    height: "250px",
                    overflow: "hidden",
                    borderRadius: "25px"
                }}>
                    <img className='img-fluid' src="https://i.pinimg.com/1200x/7f/2d/ae/7f2dae6c46c95a1633b8e0c948170fe6.jpg" alt="" />
                </div>
                <div className="outfit-image text-center border border-dark d-flex flex-column align-items-center justify-content-evenly" style={{
                    width: "450px",
                    height: "250px",
                    overflow: "hidden",
                    borderRadius: "25px"
                }}>
                    <h1>Models wearing <br /> full outfits</h1>
                    <button className='rounded-pill fs-4 p-2 px-5 bg-black text-white border-0 '>Explore More</button>
                </div>

            </div>
        </div>
    )
}

export default HomePage
