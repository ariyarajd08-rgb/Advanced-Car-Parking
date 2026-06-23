const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class JsonQuery {
  constructor(promise) {
    this.promise = promise;
  }
  
  async then(onfulfilled, onrejected) {
    try {
      const result = await this.promise;
      return onfulfilled ? onfulfilled(result) : result;
    } catch (err) {
      if (onrejected) return onrejected(err);
      throw err;
    }
  }

  sort(sortObj) {
    const nextPromise = this.promise.then(data => {
      if (!Array.isArray(data)) return data;
      const sorted = [...data];
      const key = Object.keys(sortObj)[0];
      const order = sortObj[key]; // 1 or -1
      
      sorted.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];
        
        // Handle dates
        if (typeof valA === 'string' && !isNaN(Date.parse(valA))) {
          valA = new Date(valA);
          valB = new Date(valB);
        }
        
        if (valA < valB) return order === -1 ? 1 : -1;
        if (valA > valB) return order === -1 ? -1 : 1;
        return 0;
      });
      return sorted;
    });
    return new JsonQuery(nextPromise);
  }

  limit(num) {
    const nextPromise = this.promise.then(data => {
      if (!Array.isArray(data)) return data;
      return data.slice(0, num);
    });
    return new JsonQuery(nextPromise);
  }

  populate(field) {
    const nextPromise = this.promise.then(async data => {
      if (!Array.isArray(data)) {
        return await this._populateItem(data, field);
      }
      return await Promise.all(data.map(item => this._populateItem(item, field)));
    });
    return new JsonQuery(nextPromise);
  }

  async _populateItem(item, field) {
    if (!item) return item;
    // Simple manual populate for users or bookings
    if (field === 'userId' && item.userId) {
      const usersFile = path.join(DATA_DIR, 'users.json');
      if (fs.existsSync(usersFile)) {
        const users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
        const user = users.find(u => u._id === item.userId);
        if (user) {
          const { password, ...userWithoutPassword } = user;
          return { ...item, userId: userWithoutPassword };
        }
      }
    }
    return item;
  }
}

class JsonModel {
  constructor(filename, defaultData = []) {
    this.filePath = path.join(DATA_DIR, `${filename}.json`);
    if (!fs.existsSync(this.filePath)) {
      this.write(defaultData);
    }
  }

  read() {
    try {
      const content = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      console.error(`Error reading ${this.filePath}:`, error);
      return [];
    }
  }

  write(data) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(`Error writing ${this.filePath}:`, error);
    }
  }

  find(query = {}) {
    const promise = Promise.resolve().then(() => {
      const data = this.read();
      return data.filter(item => {
        for (const key in query) {
          if (item[key] !== query[key]) return false;
        }
        return true;
      });
    });
    return new JsonQuery(promise);
  }

  findOne(query = {}) {
    const promise = Promise.resolve().then(() => {
      const data = this.read();
      return data.find(item => {
        for (const key in query) {
          if (item[key] !== query[key]) return false;
        }
        return true;
      }) || null;
    });
    return new JsonQuery(promise);
  }

  findById(id) {
    const promise = Promise.resolve().then(() => {
      const data = this.read();
      return data.find(item => item._id === id || item.id === id) || null;
    });
    return new JsonQuery(promise);
  }

  async create(doc) {
    const data = this.read();
    const newDoc = {
      _id: Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    };
    data.push(newDoc);
    this.write(data);
    return newDoc;
  }

  async findByIdAndUpdate(id, update, options = { new: true }) {
    const data = this.read();
    let updatedIndex = -1;
    data.forEach((item, index) => {
      if (item._id === id || item.id === id) {
        updatedIndex = index;
      }
    });

    if (updatedIndex === -1) return null;

    const current = data[updatedIndex];
    const newFields = update.$set ? update.$set : update;
    
    data[updatedIndex] = {
      ...current,
      ...newFields,
      updatedAt: new Date().toISOString()
    };
    
    this.write(data);
    return data[updatedIndex];
  }

  async updateOne(query, update) {
    const data = this.read();
    const itemIndex = data.findIndex(item => {
      for (const key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });

    if (itemIndex === -1) return { nModified: 0 };

    const current = data[itemIndex];
    const newFields = update.$set ? update.$set : update;

    data[itemIndex] = {
      ...current,
      ...newFields,
      updatedAt: new Date().toISOString()
    };

    this.write(data);
    return { nModified: 1 };
  }

  async deleteOne(query) {
    const data = this.read();
    const initialLength = data.length;
    const filtered = data.filter(item => {
      for (const key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });

    if (filtered.length === 0) return { deletedCount: 0 };

    const remaining = data.filter(item => !filtered.includes(item));
    this.write(remaining);
    return { deletedCount: initialLength - remaining.length };
  }

  async countDocuments(query = {}) {
    const results = await this.find(query);
    return results.length;
  }
}

module.exports = JsonModel;
