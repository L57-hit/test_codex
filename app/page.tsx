export default function Home() {
  return (
    <>
      <header className="topbar">
          <a className="brand" href="#top" aria-label="闪回收首页">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z" fill="currentColor"/>
              </svg>
            </span>
            闪回收
          </a>
          <nav className="nav" aria-label="主导航">
            <a href="#sell">我要回收</a>
            <a href="#phones">严选二手机</a>
            <a href="#store">门店环境</a>
            <a href="#service">服务保障</a>
            <a className="nav-action" href="#quote">立即估价</a>
          </nav>
        </header>
      
        <main id="top">
          <section className="hero" aria-labelledby="hero-title">
            <div>
              <h1 id="hero-title">旧手机卖得放心，好手机买得清楚。</h1>
              <p className="hero-copy">闪回收提供二手手机回收、验机、寄售和严选现货出售。在线估价，门店验机，当日打款，所有在售设备均有检测报告。</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#quote">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3v18M6 9l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  卖旧机估价
                </a>
                <a className="btn btn-ghost" href="#phones">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  选购二手机
                </a>
              </div>
              <div className="trust-row" aria-label="服务数据">
                <div className="trust-item">
                  <strong>30 分钟</strong>
                  <span>门店快速验机报价</span>
                </div>
                <div className="trust-item">
                  <strong>180 天</strong>
                  <span>严选机质保服务</span>
                </div>
                <div className="trust-item">
                  <strong>98 项</strong>
                  <span>功能与外观检测</span>
                </div>
              </div>
            </div>
      
            <aside className="quote-box" id="quote" aria-labelledby="quote-title">
              <h2 id="quote-title">回收快速估价</h2>
              <p>填写机型与状态，先拿参考价，再预约验机。</p>
              <form className="form-grid">
                <div className="field">
                  <label htmlFor="brand">手机品牌</label>
                  <select id="brand" name="brand">
                    <option>Apple iPhone</option>
                    <option>华为 HUAWEI</option>
                    <option>小米 Xiaomi</option>
                    <option>OPPO / vivo</option>
                    <option>三星 Samsung</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="model">具体型号</label>
                  <input id="model" name="model" placeholder="例如 iPhone 14 Pro 256G" />
                </div>
                <div className="field">
                  <label htmlFor="condition">成色状态</label>
                  <select id="condition" name="condition">
                    <option>95 新以上，无维修</option>
                    <option>9 成新，轻微使用痕迹</option>
                    <option>8 成新，有划痕或磕碰</option>
                    <option>功能正常，外观明显磨损</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="phone">联系方式</label>
                  <input id="phone" name="phone" placeholder="手机号 / 微信号" />
                </div>
                <button className="btn btn-primary" type="button">获取回收报价</button>
              </form>
              <div className="estimate" aria-label="参考报价">
                <div>
                  <span>热门机型平均回收价</span>
                  <strong>¥ 2,860</strong>
                </div>
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 17 9 12l4 4 7-9" stroke="#0f8a5f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </aside>
          </section>
      
          <section className="store-section" id="store" aria-labelledby="store-title">
            <div className="section-head">
              <h2 id="store-title">门店环境</h2>
              <p>用 AI 绘制三张店内环境概念图，展示接待、检测、展示三个真实服务场景，让用户先看到到店体验。</p>
            </div>
            <div className="carousel" aria-label="门店环境轮播">
              <input type="radio" name="store-slide" id="store-1" defaultChecked />
              <input type="radio" name="store-slide" id="store-2" />
              <input type="radio" name="store-slide" id="store-3" />
              <div className="slides">
                <figure className="slide">
                  <img src="https://image.pollinations.ai/prompt/photorealistic%20modern%20used%20smartphone%20recycling%20store%20interior%2C%20bright%20front%20desk%2C%20clean%20glass%20display%20counters%2C%20warm%20white%20lighting%2C%20Chinese%20retail%20shop%2C%20no%20text%2C%20no%20logo?width=1400&height=820&seed=1501&nologo=true" alt="明亮整洁的二手手机回收门店接待区" />
                  <figcaption className="slide-caption">
                    <strong>透明接待区</strong>
                    <span>开放式前台与玻璃展柜，适合线上预约后快速到店确认。</span>
                  </figcaption>
                </figure>
                <figure className="slide">
                  <img src="https://image.pollinations.ai/prompt/photorealistic%20smartphone%20inspection%20workbench%20inside%20a%20premium%20secondhand%20phone%20store%2C%20technician%20desk%2C%20diagnostic%20tools%2C%20organized%20devices%2C%20soft%20daylight%2C%20no%20text%2C%20no%20logo?width=1400&height=820&seed=1502&nologo=true" alt="二手手机检测工位和验机工具" />
                  <figcaption className="slide-caption">
                    <strong>专业验机工位</strong>
                    <span>检测工具和设备分区陈列，突出功能检测、隐私清除与报价流程。</span>
                  </figcaption>
                </figure>
                <figure className="slide">
                  <img src="https://image.pollinations.ai/prompt/photorealistic%20premium%20refurbished%20smartphone%20retail%20display%20wall%2C%20rows%20of%20phones%20in%20glass%20cases%2C%20minimal%20store%20interior%2C%20natural%20materials%2C%20soft%20ceiling%20lights%2C%20no%20text%2C%20no%20logo?width=1400&height=820&seed=1503&nologo=true" alt="严选二手手机展示墙和玻璃柜台" />
                  <figcaption className="slide-caption">
                    <strong>严选展示区</strong>
                    <span>在售设备按品牌和成色展示，用户能直接对比外观、容量与价格。</span>
                  </figcaption>
                </figure>
              </div>
              <div className="carousel-dots" aria-label="切换门店环境图片">
                <label htmlFor="store-1" aria-label="查看接待区"></label>
                <label htmlFor="store-2" aria-label="查看验机区"></label>
                <label htmlFor="store-3" aria-label="查看展示区"></label>
              </div>
            </div>
          </section>
      
          <section id="phones" aria-labelledby="phones-title">
            <div className="section-head">
              <h2 id="phones-title">今日严选二手机</h2>
              <p>每台手机都经过屏幕、摄像头、电池、主板、网络、Face ID / 指纹等检测，明码标价，支持到店自提或顺丰发货。</p>
            </div>
            <div className="product-grid">
              <article className="phone-card">
                <div className="phone-photo">
                  <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/IPhone_14_Pro_-_black.jpg?width=900" alt="真实照片：iPhone 14 Pro 黑色" />
                </div>
                <h3>iPhone 14 Pro</h3>
                <div className="meta">
                  <span>256G</span><span>深空黑</span><span>电池 91%</span>
                </div>
                <div className="price-row">
                  <span className="price">¥ 4,899</span>
                  <button className="small-btn" type="button">查看</button>
                </div>
              </article>
              <article className="phone-card">
                <div className="phone-photo">
                  <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Huawei_Mate_60_(5).jpg?width=900" alt="真实照片：华为 Mate 60 后盖" />
                </div>
                <h3>华为 Mate 60</h3>
                <div className="meta">
                  <span>512G</span><span>雅川青</span><span>国行</span>
                </div>
                <div className="price-row">
                  <span className="price">¥ 4,299</span>
                  <button className="small-btn" type="button">查看</button>
                </div>
              </article>
              <article className="phone-card">
                <div className="phone-photo">
                  <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/%E5%B0%8F%E7%B1%B314%20Pro%E5%92%8C%E5%B0%8F%E7%B1%B314%EF%BC%882024%E5%B9%B42%E6%9C%8820%E6%97%A5%EF%BC%89.jpg?width=900" alt="真实照片：小米 14 与小米 14 Pro" />
                </div>
                <h3>小米 14</h3>
                <div className="meta">
                  <span>12+256G</span><span>白色</span><span>99 新</span>
                </div>
                <div className="price-row">
                  <span className="price">¥ 2,999</span>
                  <button className="small-btn" type="button">查看</button>
                </div>
              </article>
              <article className="phone-card">
                <div className="phone-photo">
                  <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Vivo_X100.jpg?width=900" alt="真实照片：vivo X100" />
                </div>
                <h3>vivo X100 Pro</h3>
                <div className="meta">
                  <span>16+512G</span><span>辰夜黑</span><span>原装屏</span>
                </div>
                <div className="price-row">
                  <span className="price">¥ 3,699</span>
                  <button className="small-btn" type="button">查看</button>
                </div>
              </article>
            </div>
            <p className="source-note">门店环境图为 AI 生成概念图；手机图片使用真实照片，来源含 Wikimedia Commons。</p>
          </section>
      
          <section className="sell-band" id="sell" aria-labelledby="sell-title">
            <div className="sell-layout">
              <div className="section-head">
                <h2 id="sell-title">卖旧机，只需要三步</h2>
                <p>线上先估价，线下或邮寄复检确认，成交后当日打款。价格不满意可以取消交易，设备原路退回。</p>
              </div>
              <div className="steps">
                <article className="step">
                  <div className="step-num">1</div>
                  <h3>提交机型</h3>
                  <p>选择品牌、容量、成色和故障情况，系统给出参考价。</p>
                </article>
                <article className="step">
                  <div className="step-num">2</div>
                  <h3>专业验机</h3>
                  <p>工程师当面检测或录制拆包验机视频，项目公开透明。</p>
                </article>
                <article className="step">
                  <div className="step-num">3</div>
                  <h3>确认收款</h3>
                  <p>确认成交价后支持支付宝、微信、银行卡即时打款。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section id="service" aria-labelledby="service-title">
            <div className="section-head">
              <h2 id="service-title">买卖都有保障</h2>
              <p>回收看重隐私和价格，购买看重真实和售后。闪回收把两件事分开做细，再放到同一个服务流程里。</p>
            </div>
            <div className="service-grid">
              <article className="service">
                <div className="service-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 3 5 6v6c0 4.2 2.9 7.4 7 9 4.1-1.6 7-4.8 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>隐私清除</h3>
                <p>回收前协助备份、退出账号、抹除数据，交易单据留档可查。</p>
              </article>
              <article className="service">
                <div className="service-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M4 7h16v10H4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 11h8M8 15h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3>检测报告</h3>
                <p>在售二手机附带检测摘要，关键部件、维修记录、外观瑕疵清楚展示。</p>
              </article>
              <article className="service">
                <div className="service-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M6 3h12v18H6z" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 18h6M9 7h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3>售后质保</h3>
                <p>非人为功能故障提供质保服务，支持门店检测和寄修处理。</p>
              </article>
            </div>
          </section>
        </main>
      
        <footer className="footer">
          <div>
            <strong>闪回收</strong>
            <span> · 二手手机回收、寄售、严选出售</span>
          </div>
          <div className="footer-links">
            <a href="#quote">估价</a>
            <a href="#phones">买手机</a>
            <a href="#service">保障</a>
          </div>
        </footer>
    </>
  );
}
